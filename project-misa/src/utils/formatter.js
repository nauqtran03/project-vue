/* Hàm định dạng số
@param {*} value
@returns
createby: TQQUAN - 1.11.2025 
*/

export const formatterNumber = (value)=>{
    if(value === null || value === undefined) return '--';
    return new Intl.NumberFormat().format(value);
};

/* Hàm định dạng ngày 
@param {*} value
@returns
createby: TQQUAN - 1.11.2025 
*/

export const fommaterDate = (value) => {
    if(!value) return '--';
    const date = new Date(value);
    return new Intl.DateTimeFormat().format(date);
}

/* Hàm định dạng chuỗi
@param {*} value
@returns
createby: TQQUAN - 1.11.2025 
*/

export const formatterText = (value) => {
    if(value === null || value === undefined) return '--'
    return String(value);
}
