"""PAYE tax calculation utilities.

Simple, documented PAYE calculator following Nigerian PAYE bands.
This is a minimal implementation for MVP and must be verified against
FIRS rates. Uncertain values should include [VERIFY SOURCE].
"""
from dataclasses import dataclass
from typing import Dict


@dataclass
class PAYEResult:
    tax: float
    breakdown: Dict[str, float]


class PAYECalculator:
    """Calculate PAYE from gross income.

    Inputs:
        income: numeric income (monthly or yearly based on caller)

    Returns:
        PAYEResult with tax numeric and breakdown dict.
    """

    # Note: These bands are illustrative. Mark as VERIFY SOURCE in responses.
    BANDS = [
        (30000, 0.07),
        (30000, 0.11),
        (50000, 0.15),
        (float('inf'), 0.19),
    ]

    def calculate(self, income: float) -> PAYEResult:
        remaining = income
        tax = 0.0
        breakdown: Dict[str, float] = {}
        for i, (band, rate) in enumerate(self.BANDS):
            taxable = min(remaining, band)
            part_tax = taxable * rate
            breakdown[f'band_{i+1}'] = part_tax
            tax += part_tax
            remaining -= taxable
            if remaining <= 0:
                break
        return PAYEResult(tax=round(tax, 2), breakdown=breakdown)
