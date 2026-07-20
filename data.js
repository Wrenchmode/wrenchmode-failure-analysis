// WrenchMode Failure Analysis Engine - demo failure-cause library
// Each cause entry: [causeName, confidencePercent, quickCheck, correctiveAction, requiresLOTO]
const demoLibraries = {
      electrical: [
        ["Overloaded circuit or driven equipment", 86, "Compare measured current to nameplate and operating load.", "Reduce load to nameplate rating or upsize the circuit/conductor to match actual demand. Re-check current draw after correction.", true],
        ["Loose or high-resistance connection", 72, "Inspect and thermally scan terminations after proper isolation.", "Re-torque terminations to spec and replace any heat-damaged lugs or conductors before re-energizing.", true],
        ["Incorrect breaker or protection setting", 61, "Verify trip curve, rating, and configured protection values.", "Reprogram or replace the protective device to match the equipment's actual trip curve and rating requirements.", true]
      ],
      pump: [
        ["Seal flush or lubrication issue", 88, "Confirm flush flow, pressure, and clean supply path.", "Restore proper flush flow and pressure, or replace the lubrication supply line if contaminated or blocked.", true],
        ["Misalignment or excessive shaft movement", 73, "Check alignment, runout, and bearing condition.", "Realign the coupling to spec and replace worn bearings before returning the pump to service.", true],
        ["Incorrect seal installation or damaged faces", 64, "Inspect installation dimensions and seal components.", "Replace the mechanical seal, verifying correct installation dimensions per the manufacturer's spec.", true]
      ],
      hvac: [
        ["Restricted airflow", 84, "Verify filter orientation, cleanliness, blower operation, and open registers.", "Replace the filter, clear blocked registers, and confirm blower operation restores design airflow.", false],
        ["Low refrigerant or heat-transfer issue", 69, "Check temperature split and have a qualified technician verify pressures.", "Have a certified technician leak-check the system, repair as needed, and recharge to spec.", true],
        ["Thermostat, sensor, or control fault", 58, "Compare command, sensor reading, and actual equipment response.", "Recalibrate or replace the faulty sensor/thermostat and confirm the control response matches the command.", false]
      ],
      default: [
        ["Operating condition changed", 79, "Compare current load, environment, and process conditions to normal operation.", "Restore the operating condition to its normal design range, or adjust setpoints to match the new condition.", false],
        ["Mechanical or electrical degradation", 67, "Inspect for heat, vibration, looseness, wear, and abnormal current.", "Repair or replace the degraded component identified during inspection before returning to service.", true],
        ["Control, sensor, or setup issue", 54, "Verify commands, feedback signals, settings, and recent changes.", "Correct the faulty setting, signal, or configuration and confirm the equipment responds as expected.", false]
      ]
    };
