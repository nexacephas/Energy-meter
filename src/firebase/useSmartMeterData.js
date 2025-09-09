import { useState, useEffect } from "react";
import { ref, onValue } from "firebase/database";
import { database } from "./firebase"; // modular firebase import

export default function useSmartMeterData() {
  const [data, setData] = useState({
    voltage: 0,
    current: 0,
    power: 0,
    energy: 0,
    frequency: 0,
    powerFactor: 0,
    carbonEmission: 0,
    relayState: false,
    systemStatus: { carbonSafe: true, airSafe: true },
    energyChartData: [],
    carbonChartData: []
  });

  useEffect(() => {
    const smartMeterRef = ref(database, "smart_meter");

    const unsubscribe = onValue(smartMeterRef, (snapshot) => {
      const val = snapshot.val();
      if (!val) return;

      const timestamp = Date.now();

      const newEnergyData = [...data.energyChartData, { x: timestamp, y: val.energy }].slice(-24);
      const newCarbonData = [...data.carbonChartData, { x: timestamp, y: val.co2_emission_kg }].slice(-24);

      setData({
        voltage: val.voltage,
        current: val.current,
        power: val.power,
        energy: val.energy,
        frequency: val.frequency,
        powerFactor: val.power_factor,
        carbonEmission: val.co2_emission_kg,
        relayState: val.relay_state,
        systemStatus: {
          carbonSafe: val.co2_emission_kg <= 400,
          airSafe: val.mq2_ppm <= 2000
        },
        energyChartData: newEnergyData,
        carbonChartData: newCarbonData
      });
    });

    // Modular API: just return the unsubscribe function
    return () => unsubscribe();

  }, [data.energyChartData, data.carbonChartData]);

  return data;
}
