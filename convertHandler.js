function ConvertHandler() {

  this.getNum = function(input) {
    if (!input) return null;

    const firstLetterIndex = input.search(/[a-zA-Z]/);
    const numStr = firstLetterIndex === -1 ? input : input.slice(0, firstLetterIndex);

    if (numStr === '') {
      return 1;
    }

    if (!/^[0-9./]+$/.test(numStr)) {
      return null;
    }

    const parts = numStr.split('/');

    if (parts.length > 2) {
      return null;
    }

    for (let part of parts) {
      if (part === '' || (part.match(/\./g) || []).length > 1) {
        return null;
      }
      if (isNaN(Number(part))) {
        return null;
      }
    }

    if (parts.length === 2) {
      const numerator = Number(parts[0]);
      const denominator = Number(parts[1]);
      if (denominator === 0) return null;
      return numerator / denominator;
    }

    return Number(parts[0]);
  };

  this.getUnit = function(input) {
    if (!input) return null;

    const firstLetterIndex = input.search(/[a-zA-Z]/);
    if (firstLetterIndex === -1) {
      return null;
    }

    const unitStr = input.slice(firstLetterIndex).toLowerCase();
    const validUnits = ['gal', 'l', 'mi', 'km', 'lbs', 'kg'];

    if (!validUnits.includes(unitStr)) {
      return null;
    }

    return unitStr === 'l' ? 'L' : unitStr;
  };

  this.getReturnUnit = function(initUnit) {
    const unitMap = {
      gal: 'L',
      L: 'gal',
      mi: 'km',
      km: 'mi',
      lbs: 'kg',
      kg: 'lbs'
    };
    return unitMap[initUnit];
  };

  this.spellOutUnit = function(unit) {
    const spellMap = {
      gal: 'gallons',
      L: 'liters',
      mi: 'miles',
      km: 'kilometers',
      lbs: 'pounds',
      kg: 'kilograms'
    };
    return spellMap[unit];
  };

  this.convert = function(initNum, initUnit) {
    const galToL = 3.78541;
    const lbsToKg = 0.453592;
    const miToKm = 1.60934;
    let result;

    switch (initUnit) {
      case 'gal':
        result = initNum * galToL;
        break;
      case 'L':
        result = initNum / galToL;
        break;
      case 'lbs':
        result = initNum * lbsToKg;
        break;
      case 'kg':
        result = initNum / lbsToKg;
        break;
      case 'mi':
        result = initNum * miToKm;
        break;
      case 'km':
        result = initNum / miToKm;
        break;
      default:
        return null;
    }

    return Number(result.toFixed(5));
  };

  this.getString = function(initNum, initUnit, returnNum, returnUnit) {
    const initUnitString = this.spellOutUnit(initUnit);
    const returnUnitString = this.spellOutUnit(returnUnit);
    return `${initNum} ${initUnitString} converts to ${returnNum} ${returnUnitString}`;
  };

}

module.exports = ConvertHandler;