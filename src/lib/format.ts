export const faNumber = (value: number) => new Intl.NumberFormat('fa-IR').format(value);
export const toman = (value: number) => `${faNumber(value)} تومان`;
