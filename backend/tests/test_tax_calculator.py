"""Unit tests for tax calculator modules."""
import pytest
from tax_calculator.paye import PAYECalculator
from tax_calculator.vat import VATCalculator


def test_paye_basic():
    calc = PAYECalculator()
    result = calc.calculate(100000)
    assert result.tax > 0
    assert 'band_1' in result.breakdown


def test_paye_zero_income():
    calc = PAYECalculator()
    result = calc.calculate(0)
    assert result.tax == 0


def test_vat_basic():
    calc = VATCalculator()
    result = calc.calculate(1000)
    assert result.vat == 75.0  # 7.5% of 1000
    assert result.rate == 0.075


def test_vat_custom_rate():
    calc = VATCalculator()
    result = calc.calculate(1000, rate=0.10)
    assert result.vat == 100.0
    assert result.rate == 0.10
