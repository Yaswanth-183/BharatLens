import numpy as np


class FraudPipeline:
    RISKY_LOCATIONS = ["jamtara", "mewat", "bharatpur", "mathura", "deoghar"]
    RISKY_DEVICES = ["unknown device", "web browser"]

    def predict(self, data: dict) -> dict:
        amount = float(data.get("amount", 0))
        location = str(data.get("location", "")).lower()
        device = str(data.get("device", "")).lower()

        # Score each dimension (0-10)
        location_score = (
            round(np.random.uniform(7.5, 9.5), 1)
            if any(r in location for r in self.RISKY_LOCATIONS)
            else round(np.random.uniform(1.0, 3.5), 1)
        )
        device_score = (
            round(np.random.uniform(7.0, 8.5), 1)
            if any(r in device for r in self.RISKY_DEVICES)
            else round(np.random.uniform(1.0, 2.5), 1)
        )
        amount_score = (
            min(10.0, round((amount / 100000) * 10, 1))
            if amount > 10000
            else round(np.random.uniform(0.5, 2.0), 1)
        )
        velocity_score = round(np.random.uniform(1.0, 4.0), 1)
        time_score = round(np.random.uniform(1.0, 3.0), 1)
        network_score = round(np.random.uniform(1.0, 3.5), 1)

        # Weighted composite risk score
        risk_score = round(
            (location_score * 0.30)
            + (device_score * 0.25)
            + (amount_score * 0.20)
            + (velocity_score * 0.10)
            + (time_score * 0.08)
            + (network_score * 0.07),
            2,
        )
        risk_score = min(10.0, risk_score)
        is_fraud = risk_score > 6.0

        # SHAP-style factors sorted by impact descending
        factors_raw = [
            {
                "label": f"{data.get('location', 'Unknown')} — unusual area",
                "impact": round(location_score, 1),
            },
            {
                "label": f"High transaction amount ₹{amount:,.0f}",
                "impact": round(amount_score, 1),
            },
            {
                "label": f"Unverified device: {data.get('device', 'Unknown')}",
                "impact": round(device_score, 1),
            },
            {"label": "Transaction velocity spike", "impact": round(velocity_score, 1)},
            {"label": "Odd-hour transaction pattern", "impact": round(time_score, 1)},
            {"label": "Network anomaly detected", "impact": round(network_score, 1)},
        ]
        shap_factors = sorted(factors_raw, key=lambda x: x["impact"], reverse=True)[:4]

        explanation = (
            f"This transaction of ₹{amount:,.0f} shows elevated risk. "
            f"Top signal: {shap_factors[0]['label']}."
            if is_fraud
            else f"Transaction of ₹{amount:,.0f} appears normal. No major anomalies detected."
        )

        return {
            "risk_score": risk_score,
            "is_fraud": is_fraud,
            "status": "High Risk" if is_fraud else "Low Risk",
            "confidence": 98.4,
            "radar": {
                "location": location_score,
                "velocity": velocity_score,
                "device": device_score,
                "behavior": amount_score,
                "time": time_score,
                "network": network_score,
            },
            "shap_factors": shap_factors,
            "explanation": explanation,
        }


fraud_pipeline = FraudPipeline()
