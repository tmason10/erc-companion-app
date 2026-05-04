#!/usr/bin/env python3
"""
Generate narration audio for ERC Companion guided lessons.
Uses Voicebox (Chatterbox Turbo) on localhost:17493 with Tyler's voice profile.
Based on the working pattern from regenerate_v3_clean.py.
"""
import os
import sys
import json
import time
import requests

VOICEBOX = "http://localhost:17493"
PROFILE_ID = "3d5255ce-bfaf-45ba-8178-bb65e399e938"  # Tyler Mason
OUTPUT_DIR = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), "assets", "audio")

# Narration scripts: (lesson_id, slide_index, text)
NARRATIONS = [
    ("rules-1", 0, "Amateur Radio, or ham radio, is a licensed radio service regulated by the F.C.C. under Part 97. It exists to advance radio communication skills, provide emergency communications, and expand the pool of trained operators. Unlike C.B. or F.R.S. radios, amateur radio requires passing an exam. But the privileges are far greater."),
    ("rules-1", 1, "The F.C.C. currently issues three license classes. Technician is the entry level, giving you full V.H.F. and U.H.F. privileges, plus limited H.F. on the 10 meter band. General adds most H.F. band privileges. And Amateur Extra gives you full privileges on all amateur bands. Each person may hold only one license at a time. Licenses are valid for 10 years."),
    ("rules-1", 3, "Your license is official when it appears in the F.C.C. Universal Licensing System database, also known as U.L.S. You don't need a printed certificate. The U.L.S. database is the proof. After passing your exam, your call sign typically appears within a few days."),
    ("rules-1", 5, "The Federal Communications Commission, the F.C.C., is the sole agency that regulates and enforces amateur radio rules in the United States. Not FEMA. Not Homeland Security. Just the F.C.C. They can inspect your station, issue fines, and revoke licenses."),
    ("rules-2", 0, "As a Technician, you get full privileges on V.H.F. and U.H.F. bands. That includes 6 meters, 2 meters which is the most popular band, 70 centimeters, and 23 centimeters. On H.F., Technicians can only use phone on the 10 meter band."),
    ("rules-2", 1, "Some frequencies you absolutely need to know. 146 point 520 megahertz is the national 2 meter simplex calling frequency. This is where you go to make contacts without a repeater. The 2 meter band spans 144 to 148 megahertz."),
    ("rules-2", 4, "Here's a critical rule you must remember. Willful interference with any amateur station is never permitted. Not to stop rule-breakers. Not during tests. Never. In bands where amateur radio is a secondary service, you must avoid interfering with primary users."),
    ("rules-3", 0, "RACES, the Radio Amateur Civil Emergency Service, is an F.C.C. authorized emergency communications service. It uses amateur radio frequencies and stations, operated by certified amateur operators. RACES is activated during declared emergencies by local, state, or federal authorities."),
    ("rules-3", 2, "The Amateur Radio Service was created to advance skills in the technical and communication phases of the radio art. To provide emergency communications. And to expand the pool of trained radio operators. This isn't just a hobby. It's a service."),
    ("operating-1", 0, "A repeater receives your signal on one frequency and retransmits it on another, dramatically extending your range. Instead of radio-to-radio at maybe 5 miles with a handheld, a repeater on a hilltop can cover 50 plus miles."),
    ("operating-1", 1, "Since a repeater receives and transmits on different frequencies, your radio needs to know the offset. On 2 meters, the standard offset is plus or minus 600 kilohertz. Your radio handles this automatically once programmed."),
    ("operating-1", 3, "Most repeaters require a C.T.C.S.S. tone, also called a P.L. tone, to activate. This is a sub-audible tone your radio sends along with your voice. If you don't have the right tone programmed, the repeater ignores you."),
    ("operating-1", 5, "Simplex means communicating directly radio-to-radio, without a repeater. Both stations transmit and receive on the same frequency. The national 2 meter simplex calling frequency is 146 point 520 megahertz."),
    ("operating-2", 0, "To call a specific station on a repeater, say their call sign first, then yours. For example, Whiskey 5 Alpha Bravo Charlie, this is Kilo Golf 5 X-ray Yankee Zulu."),
    ("operating-2", 2, "A net is a scheduled on-air meeting directed by a Net Control Station. When checking in, give your call sign, name, and whether you have traffic. Wait for Net Control to acknowledge before transmitting again. Keep transmissions brief."),
    ("waves-1", 0, "Radio waves are electromagnetic radiation, the same type of energy as visible light, just at much lower frequencies. They travel at the speed of light, about 300 million meters per second. And they are non-ionizing radiation, meaning they're safe, unlike X-rays."),
    ("waves-1", 2, "Frequency and wavelength are inversely related. Wavelength in meters equals 300 divided by frequency in megahertz. So 146 megahertz gives you about 2 meters. That's why it's called the 2 meter band."),
    ("waves-1", 3, "V.H.F. and U.H.F. signals primarily travel in straight lines, called line of sight. But the atmosphere bends radio waves slightly toward Earth, so V.H.F. actually travels a bit farther than visual line of sight."),
    ("electrical-1", 0, "Everything in electronics comes down to four measurements. Voltage, measured in volts, is the pressure pushing electrons. Current, measured in amperes, is the flow of electrons. Resistance, measured in ohms, opposes current flow. And power, measured in watts, is the rate of energy use."),
    ("electrical-1", 2, "Ohm's Law is the most important formula in electronics. E equals I times R. Voltage equals current times resistance. For example, a 12 volt battery driving a 4 ohm load gives you 3 amps."),
    ("electrical-1", 4, "Power tells you how fast energy is being used. P equals E times I. Power equals voltage times current. A radio drawing 10 amps from a 13 point 8 volt supply uses 138 watts."),
    ("setup-1", 0, "Your radio needs clean, reliable power. For a home station, use a regulated 13 point 8 volt D.C. power supply. For mobile, connect directly to the vehicle battery with proper inline fuses. For emergencies, plan for 72 hours of backup power."),
    ("setup-1", 2, "Squelch is your best friend in radio. It mutes the receiver output when no signal is present, eliminating background noise. Turn the squelch up until the noise stops. That's your threshold."),
    ("setup-1", 4, "A low-pass filter between your transmitter and antenna reduces harmonic emissions. These are unwanted signals at multiples of your frequency. Proper grounding and ferrite chokes also help reduce interference."),
    ("circuits-1", 0, "A transceiver combines a transmitter and receiver in one box. Almost every modern amateur radio is a transceiver. Two key specs: sensitivity, how well it detects weak signals, and selectivity, how well it separates closely-spaced signals."),
    ("circuits-1", 2, "A dummy load is a big 50 ohm resistor that absorbs your transmitter's power without radiating a signal. Use it when testing, programming, or adjusting settings. It converts R.F. energy to heat."),
    ("circuits-1", 4, "S.W.R., or Standing Wave Ratio, measures antenna match quality. 1 to 1 is perfect. 2 to 1 is acceptable. 3 to 1 or higher means too much reflected power, which can damage your radio."),
    ("antennas-1", 0, "Your antenna matters more than your radio. A better antenna beats more power every time. Vertical antennas radiate equally in all horizontal directions. Beam antennas focus energy one way for gain. And the rubber duck on your handheld is convenient but inefficient."),
    ("antennas-1", 2, "For a quarter-wave vertical, the length in feet equals 234 divided by frequency in megahertz. At 146 megahertz, that's about 1 point 6 feet, or 19 inches. That's why 2 meter handhelds have such short antennas."),
    ("antennas-1", 4, "Coaxial cable connects your radio to your antenna. Standard impedance is 50 ohms. R.G. 58 is thin and flexible but has higher loss. R.G. 8 is thicker with lower loss. L.M.R. 400 has the lowest loss."),
    ("safety-1", 0, "Even a 12 volt battery is dangerous. It can deliver enough current to cause severe burns. Lead-acid batteries produce explosive hydrogen gas when charging. And battery acid is corrosive. Always wear eye protection."),
    ("safety-1", 2, "A fuse protects your circuit by melting and breaking the connection when excessive current flows. Always use proper fusing on power connections. A fuse is cheap. Your radio and your house are not."),
    ("safety-1", 4, "Amateur radio R.F. is non-ionizing radiation. It is not the same as nuclear radiation or X-rays. At normal power levels, the risk is low but not zero. Keep a safe distance from transmitting antennas."),
    ("emops-1", 0, "In the E.R.C. chain of command, Ward E.C. reports to Stake E.C., who reports to Council E.C., who reports to Area E.C. Follow the chain. Don't skip levels unless directed. The Net Control Station directs all traffic."),
    ("emops-1", 2, "When you hear emergency traffic, step one, stop transmitting and listen. Step two, check in with your call sign, name, location, and any traffic. Step three, wait for Net Control to direct you. Keep transmissions short and clear."),
    ("emops-1", 4, "Every E.R.C. operator needs a go kit ready at all times. Your radio. Batteries charged plus spares. Plan for 72 hours. A better antenna like a roll-up J-pole. Cables, adapters, headset. Notepad and pens. A laminated frequency reference card."),
    ("emops-1", 6, "Know your radio service options. Amateur Radio is the most capable but requires a license exam. G.M.R.S. requires a license but no exam. F.R.S., the Family Radio Service, needs no license at all. Perfect for family emergency comms, though range is limited."),

    # ── New lessons ──────────────────────────
    # electrical-2: Components & Circuits
    ("electrical-2", 0, "Resistors oppose the flow of current. They are the most basic passive component. Resistance is measured in ohms. A potentiometer is a variable resistor. The knob you turn to adjust volume is usually a potentiometer. Resistors dissipate energy as heat."),
    ("electrical-2", 2, "Capacitors store energy in an electric field between two plates. Measured in farads. They block D.C. but pass A.C. signals. Inductors store energy in a magnetic field created by a coil of wire. Measured in henrys. Together, capacitors and inductors are used in filters, tuning circuits, and oscillators."),
    ("electrical-2", 4, "Semiconductors like silicon are the foundation of modern electronics. A diode allows current in one direction only, used for rectification. An L.E.D. is a diode that emits light. A transistor switches or amplifies signals. It's the building block of every digital circuit. All modern radios contain thousands of transistors."),

    # waves-2: Propagation & Band Characteristics
    ("waves-2", 0, "V.H.F. and U.H.F. signals travel primarily by line of sight. The higher you are, the farther you reach. Obstacles like buildings and hills block these signals. That's why repeaters on hilltops are so valuable. They see farther than ground-level stations. Picket fencing is the rapid flutter you hear when a mobile station moves through signal reflections."),
    ("waves-2", 2, "Sometimes V.H.F. signals travel much farther than expected. Tropospheric ducting occurs when atmospheric layers bend signals along the Earth, sometimes hundreds of miles. Sporadic E is when patches of ionized gas reflect V.H.F. signals. Auroral reflection bounces signals off the aurora, but they sound distorted and fluttery."),
    ("waves-2", 4, "H.F. signals, 3 to 30 megahertz, can bounce off the ionosphere and travel worldwide. This is called skywave propagation. Lower H.F. bands work better at night. Higher bands work better during daytime. As a Technician, you only have H.F. phone privileges on 10 meters. But that band can go worldwide when conditions are right."),

    # antennas-2: Feed Lines & Connectors
    ("antennas-2", 0, "Coax connects your radio to your antenna. All amateur coax is 50 ohms impedance. R.G. 58 is thin and flexible but has higher loss. R.G. 8 or R.G. 213 is standard for most installations. L.M.R. 400 has the lowest loss but is thicker and stiffer. The key rule, use the shortest cable possible. Every foot of coax loses signal."),
    ("antennas-2", 2, "Common connectors in amateur radio. P.L. 259 and S.O. 239 are the standard for H.F. and V.H.F. Type N connectors maintain proper impedance through U.H.F. Use them above 400 megahertz. B.N.C. is quick-connect, common on test equipment. S.M.A. is small, used on handheld radios. Always use quality connectors. A bad connector wastes more signal than cheap coax."),
    ("antennas-2", 4, "Your antenna and feed line need to be impedance matched. Both should be 50 ohms for maximum efficiency. An antenna tuner, more accurately called a transmatch, can adjust the impedance match between your radio and antenna system. It doesn't actually tune the antenna. It compensates for the mismatch. A good match means low S.W.R. Under 2 to 1 is fine."),

    # safety-2: Tower Safety & RF Exposure
    ("safety-2", 0, "Tower work is the most dangerous activity in amateur radio. Never climb alone. Always have a ground helper. Always wear a climbing harness, hard hat, and safety glasses. Ensure all transmitters are off and locked out before climbing. Keep antennas far enough from power lines that if they fall, they cannot contact the lines."),
    ("safety-2", 2, "Amateur radio R.F. is non-ionizing radiation. Not the same as X-rays or nuclear radiation. At normal power levels, risk is low. But R.F. energy can cause tissue heating at close range with high power. The F.C.C. requires all amateur stations to evaluate compliance with R.F. exposure limits. Key factors are power level, distance from antenna, duty cycle, and frequency."),
    ("safety-2", 4, "Proper grounding protects your equipment and your home. All antenna feed lines should be grounded at the building entry point. Use a single-point ground system. All grounds connect to one point. Disconnect antenna feed lines during thunderstorms when possible. Lightning arrestors provide some protection but are not foolproof."),

    # setup-2: Programming Your Radio
    ("setup-2", 0, "Modern radios can store hundreds of memory channels. Each channel saves the frequency, repeater offset, C.T.C.S.S. tone, power level, and channel name. Programming your local repeaters into memory means you can switch between them instantly. In an emergency, speed matters."),
    ("setup-2", 2, "Key settings to understand on your radio. V.F.O. mode for manual frequency entry. Memory mode to recall stored channels. Scan to automatically check multiple frequencies for activity. Dual watch to monitor two frequencies. V.O.X. for voice-operated transmit. And tone mode to set your C.T.C.S.S. encode and decode."),
    ("setup-2", 3, "You can program your radio two ways. From the front panel, entering settings manually using the radio's buttons. Slow but always available. Or using computer software and a cable. Programs like CHIRP let you enter frequencies on a spreadsheet and upload to the radio. Much faster for programming many channels. But always learn front-panel programming. Your computer won't always be available."),
]


def generate_clip(lesson_id, slide_idx, text, attempt=1):
    """Generate one audio clip using the working Voicebox pattern."""
    filename = f"{lesson_id}_s{slide_idx}.wav"
    filepath = os.path.join(OUTPUT_DIR, filename)

    # Skip if already exists
    if os.path.exists(filepath) and os.path.getsize(filepath) > 5000:
        return filepath, "skipped"

    print(f"  Clearing cache...", flush=True)
    try:
        requests.post(f"{VOICEBOX}/cache/clear", timeout=10)
    except:
        pass
    time.sleep(3)

    # Submit generation
    resp = requests.post(f"{VOICEBOX}/generate", json={
        "profile_id": PROFILE_ID,
        "text": text,
        "engine": "chatterbox_turbo",
        "language": "en",
    }, timeout=30)
    resp.raise_for_status()
    gen = resp.json()
    gen_id = gen["id"]
    print(f"  Generation ID: {gen_id[:8]}...", flush=True)

    # Poll for completion (up to 3 minutes)
    for i in range(60):
        time.sleep(3)
        try:
            h = requests.get(f"{VOICEBOX}/history/{gen_id}", timeout=10).json()
        except:
            continue

        if h["status"] == "completed" and h.get("duration", 0) > 0:
            # Download audio
            audio_resp = requests.get(f"{VOICEBOX}/history/{gen_id}/export-audio", timeout=30)
            if audio_resp.status_code == 200 and len(audio_resp.content) > 1000:
                with open(filepath, "wb") as f:
                    f.write(audio_resp.content)
                dur = h["duration"]
                if dur < 3 and attempt < 3:
                    print(f"  WARNING: {dur:.1f}s too short, retrying...", flush=True)
                    time.sleep(10)
                    return generate_clip(lesson_id, slide_idx, text, attempt + 1)
                size_kb = len(audio_resp.content) / 1024
                print(f"  OK: {dur:.1f}s, {size_kb:.0f} KB", flush=True)
                return filepath, "ok"
            else:
                print(f"  Export failed ({audio_resp.status_code})", flush=True)
                return None, "export_failed"

        elif h["status"] == "completed" and h.get("duration", 0) == 0:
            # Sometimes duration reports 0 briefly before updating — keep waiting
            if i > 30:
                print(f"  FAIL: 0 duration after extended wait", flush=True)
                if attempt < 3:
                    time.sleep(15)
                    return generate_clip(lesson_id, slide_idx, text, attempt + 1)
                return None, "zero_duration"

        elif h["status"] == "failed":
            print(f"  FAIL: {h.get('error', 'unknown')}", flush=True)
            if attempt < 3:
                time.sleep(15)
                return generate_clip(lesson_id, slide_idx, text, attempt + 1)
            return None, "failed"

    print(f"  TIMEOUT after 3 minutes", flush=True)
    return None, "timeout"


def main():
    os.makedirs(OUTPUT_DIR, exist_ok=True)
    total = len(NARRATIONS)
    success = 0
    failed = 0

    print(f"=== ERC Companion Narration Generator ===", flush=True)
    print(f"Clips to generate: {total}", flush=True)
    print(f"Output: {OUTPUT_DIR}", flush=True)
    print(f"Voice: Tyler Mason ({PROFILE_ID[:8]}...)", flush=True)
    print(f"Engine: chatterbox_turbo", flush=True)
    print(flush=True)

    for i, (lesson_id, slide_idx, text) in enumerate(NARRATIONS):
        filename = f"{lesson_id}_s{slide_idx}.wav"
        print(f"[{i+1}/{total}] {filename}", flush=True)
        print(f"  Text: {text[:70]}...", flush=True)

        result, status = generate_clip(lesson_id, slide_idx, text)
        if status == "ok":
            success += 1
        elif status == "skipped":
            print(f"  Already exists, skipping", flush=True)
            success += 1
        else:
            failed += 1

        # Cooldown between generations
        if i < total - 1 and status != "skipped":
            print(f"  Cooling down 12s...", flush=True)
            time.sleep(12)

    print(f"\n=== DONE: {success} success, {failed} failed out of {total} ===", flush=True)

    # Generate index JSON
    index = {}
    for lesson_id, slide_idx, _ in NARRATIONS:
        filename = f"{lesson_id}_s{slide_idx}.wav"
        filepath = os.path.join(OUTPUT_DIR, filename)
        if os.path.exists(filepath) and os.path.getsize(filepath) > 1000:
            if lesson_id not in index:
                index[lesson_id] = {}
            index[lesson_id][str(slide_idx)] = filename

    with open(os.path.join(OUTPUT_DIR, "index.json"), "w") as f:
        json.dump(index, f, indent=2)
    print(f"Audio index written.", flush=True)


if __name__ == "__main__":
    main()
