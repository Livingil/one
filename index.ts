interface TotalPriceParams {
  price: number;
  discount: number;
  isInstallment: boolean;
  months: number;
}

const totalPrice = ({
  price,
  discount,
  isInstallment,
  months,
}: TotalPriceParams): number => {
  const discountedPrice = price - (price / 100) * discount;
  if (isInstallment) {
    return discountedPrice / months;
  }
  return discountedPrice;
};

const price = totalPrice({
  price: 100000,
  discount: 25,
  isInstallment: true,
  months: 12,
});
console.log(price); // 6250
