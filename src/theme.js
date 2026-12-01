// Seasonal themes, activated automatically by date.

// Christmas: from December 1st to January 6th (Dia de Reis), inclusive.
export const isChristmasSeason = (date = new Date()) => {
    const month = date.getMonth();
    const day = date.getDate();
    return month === 11 || (month === 0 && day <= 6);
};

export const getSeasonalTheme = (date = new Date()) =>
    isChristmasSeason(date) ? 'christmas' : 'default';
