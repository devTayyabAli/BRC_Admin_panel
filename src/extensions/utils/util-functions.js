export const capitalizeWords = (str) => {
  if (str?.length) {
    const words = str.split(" ");
    const capitalizedWords = words.map((word) => {
      return word.charAt(0).toUpperCase() + word.slice(1);
    });
    return capitalizedWords.join(" ");
  } else return;
};
export const capitalizeUnderScoreWords = (str) => {
  if (str?.length) {
    const words = str.split("_");
    const capitalizedWords = words.map((word) => {
      return word.charAt(0).toUpperCase() + word.slice(1);
    });
    return capitalizedWords.join(" ");
  } else return;
};
