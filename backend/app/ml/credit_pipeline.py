class CreditPipeline:
    BILL_MAP = {"Poor": 0, "Average": 1, "Good": 2}
    RECHARGE_MAP = {"Low": 0, "Medium": 1, "High": 2}
    LOAN_TYPES = {
        "Farmer": "Kisan Microloan",
        "Daily Wage Worker": "Rozgar Loan",
        "Small Business": "MSME Loan",
        "Artisan": "Shilp Udyog Loan",
    }

    def predict(self, data: dict) -> dict:
        bill_score = self.BILL_MAP.get(data.get("bill_history", "Average"), 1)
        recharge_score = self.RECHARGE_MAP.get(data.get("recharge", "Medium"), 1)
        income = float(data.get("income", 0))
        savings = float(data.get("savings", 0))
        name = data.get("name", "")
        occupation = data.get("occupation", "Farmer")

        base = 400
        base += bill_score * 100
        base += recharge_score * 40
        if income > 20000:
            base += 80
        elif income > 10000:
            base += 40
        if savings > 10000:
            base += 60
        elif savings > 5000:
            base += 30

        credit_score = float(min(850, max(300, base)))
        # Round loan eligibility to nearest 1000
        loan_eligibility = float(round(credit_score * 80, -3))
        loan_type = self.LOAN_TYPES.get(occupation, "General Microloan")

        trust_path = [
            {
                "title": "Mobile Recharge Consistency",
                "subtitle": f"{data.get('recharge', 'Medium')} recharge activity detected",
                "points": recharge_score * 20 + 10,
                "done": recharge_score >= 1,
            },
            {
                "title": "Utility Bills Paid",
                "subtitle": f"Bill history: {data.get('bill_history', 'Average')}",
                "points": bill_score * 40 + 10,
                "done": bill_score >= 1,
            },
            {
                "title": "Income Regularity",
                "subtitle": f"₹{income:,.0f} per month",
                "points": 25 if income > 10000 else 10,
                "done": income > 0,
            },
            {
                "title": "Savings Behaviour",
                "subtitle": f"₹{savings:,.0f} saved",
                "points": 20 if savings > 5000 else 8,
                "done": savings > 0,
            },
            {
                "title": "Bank Account Linked",
                "subtitle": "Link Jan Dhan account to unlock +15 pts",
                "points": 15,
                "done": False,
            },
        ]

        return {
            "credit_score": credit_score,
            "loan_eligibility": loan_eligibility,
            "loan_type": loan_type,
            "trust_path": trust_path,
            "message": (
                f"Great news {name}! Your BharatLens score is {int(credit_score)}. "
                f"You qualify for a {loan_type} up to ₹{loan_eligibility:,.0f}."
            ),
        }


credit_pipeline = CreditPipeline()
