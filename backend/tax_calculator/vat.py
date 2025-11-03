"""VAT calculation utilities."""
from dataclasses import dataclass
from typing import Dict


@dataclass
class VATResult:
    vat: float
    rate: float


class VATCalculator:
    DEFAULT_RATE = 0.075  # 7.5% VAT

    def calculate(self, amount: float, rate: float | None = None) -> VATResult:
        r = rate if rate is not None else self.DEFAULT_RATE
        vat = round(amount * r, 2)
        return VATResult(vat=vat, rate=r)
