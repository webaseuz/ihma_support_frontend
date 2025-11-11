
export const useDate = () => {

    // Bir necha oy oldingi vaqtni qaytaradi DD.MM-1.YYYY Defaut 1
  const getOneMonthAgoDate = (n = 1): string => {
    const today = new Date();

    today.setMonth(today.getMonth() - n);

    const day = String(today.getDate()).padStart(2, "0");
    const month = String(today.getMonth() + 1).padStart(2, "0");
    const year = today.getFullYear();
    return `${day}.${month}.${year}`;
  };

  // Bugungi kun DD.MM.YYYY
  const getToday = (): string => {
    const today = new Date();

    const day = String(today.getDate()).padStart(2, "0");
    const month = String(today.getMonth() + 1).padStart(2, "0"); 
    const year = today.getFullYear();

    return `${day}.${month}.${year}`;
  };
  return {
    getOneMonthAgoDate,
    getToday
  };
};
