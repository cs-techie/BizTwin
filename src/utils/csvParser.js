// CSV Parser for BizTwin dataset - Direct inline data from CSV file

const rawCSVData = `Date,Product_Name,Category,Quantity_Sold,Price,Stock_Left,Customer_Type
2026-03-01,Milk,Dairy,34,50,292,Regular
2026-03-01,Bread,Bakery,36,40,280,Regular
2026-03-01,Rice,Grocery,36,60,281,Regular
2026-03-01,Eggs,Dairy,50,6,297,Regular
2026-03-01,Sugar,Grocery,41,45,299,Regular
2026-03-01,Oil,Grocery,42,120,292,Walk-in
2026-03-01,Biscuits,Snacks,34,20,282,Regular
2026-03-01,Soap,Personal Care,50,35,282,Walk-in
2026-03-01,Tea,Beverages,31,80,298,Walk-in
2026-03-01,Coffee,Beverages,38,150,290,Walk-in
2026-03-02,Milk,Dairy,47,50,283,Regular
2026-03-02,Bread,Bakery,39,40,279,Regular
2026-03-02,Rice,Grocery,51,60,284,Walk-in
2026-03-02,Eggs,Dairy,46,6,290,Regular
2026-03-02,Sugar,Grocery,46,45,286,Walk-in
2026-03-02,Oil,Grocery,39,120,280,Regular
2026-03-02,Biscuits,Snacks,51,20,288,Regular
2026-03-02,Soap,Personal Care,40,35,293,Regular
2026-03-02,Tea,Beverages,48,80,285,Walk-in
2026-03-02,Coffee,Beverages,36,150,295,Walk-in
2026-03-03,Milk,Dairy,52,50,275,Regular
2026-03-03,Bread,Bakery,42,40,271,Regular
2026-03-03,Rice,Grocery,53,60,282,Walk-in
2026-03-03,Eggs,Dairy,48,6,284,Walk-in
2026-03-03,Sugar,Grocery,36,45,287,Walk-in
2026-03-03,Oil,Grocery,37,120,274,Walk-in
2026-03-03,Biscuits,Snacks,49,20,278,Regular
2026-03-03,Soap,Personal Care,45,35,279,Regular
2026-03-03,Tea,Beverages,48,80,288,Regular
2026-03-03,Coffee,Beverages,50,150,287,Walk-in
2026-03-04,Milk,Dairy,49,50,275,Regular
2026-03-04,Bread,Bakery,50,40,278,Regular
2026-03-04,Rice,Grocery,37,60,282,Regular
2026-03-04,Eggs,Dairy,39,6,265,Walk-in
2026-03-04,Sugar,Grocery,37,45,276,Regular
2026-03-04,Oil,Grocery,55,120,266,Regular
2026-03-04,Biscuits,Snacks,45,20,271,Regular
2026-03-04,Soap,Personal Care,41,35,281,Walk-in
2026-03-04,Tea,Beverages,52,80,265,Walk-in
2026-03-04,Coffee,Beverages,51,150,269,Walk-in
2026-03-05,Milk,Dairy,38,50,273,Walk-in
2026-03-05,Bread,Bakery,48,40,260,Regular
2026-03-05,Rice,Grocery,44,60,279,Walk-in
2026-03-05,Eggs,Dairy,49,6,271,Regular
2026-03-05,Sugar,Grocery,48,45,274,Walk-in
2026-03-05,Oil,Grocery,44,120,261,Walk-in
2026-03-05,Biscuits,Snacks,47,20,279,Regular
2026-03-05,Soap,Personal Care,43,35,274,Walk-in
2026-03-05,Tea,Beverages,43,80,266,Regular
2026-03-05,Coffee,Beverages,45,150,262,Regular
2026-03-06,Milk,Dairy,52,50,264,Regular
2026-03-06,Bread,Bakery,46,40,278,Walk-in
2026-03-06,Rice,Grocery,35,60,283,Regular
2026-03-06,Eggs,Dairy,51,6,274,Walk-in
2026-03-06,Sugar,Grocery,42,45,286,Regular
2026-03-06,Oil,Grocery,39,120,274,Regular
2026-03-06,Biscuits,Snacks,53,20,274,Walk-in
2026-03-06,Soap,Personal Care,48,35,264,Regular
2026-03-06,Tea,Beverages,40,80,286,Walk-in
2026-03-06,Coffee,Beverages,39,150,281,Walk-in
2026-03-07,Milk,Dairy,43,50,273,Walk-in
2026-03-07,Bread,Bakery,47,40,271,Regular
2026-03-07,Rice,Grocery,48,60,276,Walk-in
2026-03-07,Eggs,Dairy,36,6,282,Regular
2026-03-07,Sugar,Grocery,44,45,283,Walk-in
2026-03-07,Oil,Grocery,49,120,277,Walk-in
2026-03-07,Biscuits,Snacks,41,20,276,Regular
2026-03-07,Soap,Personal Care,46,35,276,Walk-in
2026-03-07,Tea,Beverages,51,80,280,Regular
2026-03-07,Coffee,Beverages,43,150,275,Walk-in
2026-03-08,Milk,Dairy,50,50,269,Regular
2026-03-08,Bread,Bakery,44,40,270,Regular
2026-03-08,Rice,Grocery,39,60,285,Regular
2026-03-08,Eggs,Dairy,47,6,278,Walk-in
2026-03-08,Sugar,Grocery,39,45,280,Regular
2026-03-08,Oil,Grocery,41,120,283,Regular
2026-03-08,Biscuits,Snacks,48,20,281,Regular
2026-03-08,Soap,Personal Care,40,35,284,Regular
2026-03-08,Tea,Beverages,45,80,274,Walk-in
2026-03-08,Coffee,Beverages,50,150,273,Walk-in
2026-03-09,Milk,Dairy,36,50,280,Walk-in
2026-03-09,Bread,Bakery,51,40,274,Regular
2026-03-09,Rice,Grocery,46,60,278,Walk-in
2026-03-09,Eggs,Dairy,44,6,281,Regular
2026-03-09,Sugar,Grocery,48,45,281,Walk-in
2026-03-09,Oil,Grocery,37,120,281,Walk-in
2026-03-09,Biscuits,Snacks,42,20,287,Regular
2026-03-09,Soap,Personal Care,49,35,280,Walk-in
2026-03-09,Tea,Beverages,38,80,281,Regular
2026-03-09,Coffee,Beverages,48,150,280,Walk-in
2026-03-10,Milk,Dairy,48,50,276,Regular
2026-03-10,Bread,Bakery,40,40,283,Regular
2026-03-10,Rice,Grocery,42,60,287,Regular
2026-03-10,Eggs,Dairy,50,6,268,Walk-in
2026-03-10,Sugar,Grocery,37,45,284,Regular
2026-03-10,Oil,Grocery,43,120,275,Regular
2026-03-10,Biscuits,Snacks,46,20,283,Regular
2026-03-10,Soap,Personal Care,43,35,283,Regular
2026-03-10,Tea,Beverages,42,80,275,Walk-in
2026-03-10,Coffee,Beverages,41,150,282,Walk-in
2026-03-11,Milk,Dairy,51,50,267,Regular
2026-03-11,Bread,Bakery,48,40,270,Regular
2026-03-11,Rice,Grocery,45,60,282,Regular
2026-03-11,Eggs,Dairy,49,6,275,Walk-in
2026-03-11,Sugar,Grocery,40,45,285,Regular
2026-03-11,Oil,Grocery,40,120,282,Regular
2026-03-11,Biscuits,Snacks,50,20,278,Regular
2026-03-11,Soap,Personal Care,47,35,277,Regular
2026-03-11,Tea,Beverages,46,80,282,Walk-in
2026-03-11,Coffee,Beverages,48,150,278,Walk-in
2026-03-12,Milk,Dairy,45,50,274,Walk-in
2026-03-12,Bread,Bakery,43,40,276,Regular
2026-03-12,Rice,Grocery,50,60,280,Walk-in
2026-03-12,Eggs,Dairy,46,6,280,Regular
2026-03-12,Sugar,Grocery,43,45,281,Walk-in
2026-03-12,Oil,Grocery,44,120,279,Walk-in
2026-03-12,Biscuits,Snacks,47,20,280,Regular
2026-03-12,Soap,Personal Care,44,35,281,Walk-in
2026-03-12,Tea,Beverages,49,80,277,Regular
2026-03-12,Coffee,Beverages,52,150,274,Walk-in
2026-03-13,Milk,Dairy,40,50,283,Regular
2026-03-13,Bread,Bakery,49,40,273,Regular
2026-03-13,Rice,Grocery,41,60,284,Regular
2026-03-13,Eggs,Dairy,45,6,283,Walk-in
2026-03-13,Sugar,Grocery,46,45,282,Regular
2026-03-13,Oil,Grocery,38,120,283,Regular
2026-03-13,Biscuits,Snacks,44,20,284,Regular
2026-03-13,Soap,Personal Care,50,35,282,Regular
2026-03-13,Tea,Beverages,47,80,283,Walk-in
2026-03-13,Coffee,Beverages,44,150,285,Walk-in
2026-03-14,Milk,Dairy,47,50,278,Regular
2026-03-14,Bread,Bakery,41,40,279,Regular
2026-03-14,Rice,Grocery,44,60,283,Regular
2026-03-14,Eggs,Dairy,52,6,277,Walk-in
2026-03-14,Sugar,Grocery,39,45,286,Regular
2026-03-14,Oil,Grocery,46,120,280,Regular
2026-03-14,Biscuits,Snacks,48,20,281,Regular
2026-03-14,Soap,Personal Care,42,35,283,Regular
2026-03-14,Tea,Beverages,43,80,281,Walk-in
2026-03-14,Coffee,Beverages,49,150,279,Walk-in
2026-03-15,Milk,Dairy,49,50,272,Walk-in
2026-03-15,Bread,Bakery,46,40,277,Regular
2026-03-15,Rice,Grocery,47,60,281,Walk-in
2026-03-15,Eggs,Dairy,48,6,276,Regular
2026-03-15,Sugar,Grocery,44,45,283,Walk-in
2026-03-15,Oil,Grocery,42,120,281,Walk-in
2026-03-15,Biscuits,Snacks,45,20,283,Regular
2026-03-15,Soap,Personal Care,47,35,282,Walk-in
2026-03-15,Tea,Beverages,50,80,279,Regular
2026-03-15,Coffee,Beverages,46,150,283,Walk-in
2026-03-16,Milk,Dairy,53,50,269,Regular
2026-03-16,Bread,Bakery,44,40,280,Regular
2026-03-16,Rice,Grocery,43,60,286,Regular
2026-03-16,Eggs,Dairy,41,6,283,Walk-in
2026-03-16,Sugar,Grocery,50,45,278,Regular
2026-03-16,Oil,Grocery,45,120,283,Regular
2026-03-16,Biscuits,Snacks,49,20,282,Regular
2026-03-16,Soap,Personal Care,46,35,283,Regular
2026-03-16,Tea,Beverages,48,80,282,Walk-in
2026-03-16,Coffee,Beverages,50,150,281,Walk-in
2026-03-17,Milk,Dairy,46,50,278,Regular
2026-03-17,Bread,Bakery,50,40,275,Regular
2026-03-17,Rice,Grocery,49,60,282,Regular
2026-03-17,Eggs,Dairy,47,6,280,Walk-in
2026-03-17,Sugar,Grocery,41,45,284,Regular
2026-03-17,Oil,Grocery,47,120,279,Regular
2026-03-17,Biscuits,Snacks,43,20,284,Regular
2026-03-17,Soap,Personal Care,48,35,281,Regular
2026-03-17,Tea,Beverages,44,80,283,Walk-in
2026-03-17,Coffee,Beverages,47,150,282,Walk-in
2026-03-18,Milk,Dairy,51,50,273,Walk-in
2026-03-18,Bread,Bakery,47,40,278,Regular
2026-03-18,Rice,Grocery,46,60,283,Walk-in
2026-03-18,Eggs,Dairy,49,6,278,Regular
2026-03-18,Sugar,Grocery,43,45,282,Walk-in
2026-03-18,Oil,Grocery,44,120,281,Walk-in
2026-03-18,Biscuits,Snacks,46,20,282,Regular
2026-03-18,Soap,Personal Care,45,35,282,Walk-in
2026-03-18,Tea,Beverages,48,80,280,Regular
2026-03-18,Coffee,Beverages,51,150,278,Walk-in
2026-03-19,Milk,Dairy,48,50,277,Regular
2026-03-19,Bread,Bakery,43,40,282,Regular
2026-03-19,Rice,Grocery,50,60,279,Regular
2026-03-19,Eggs,Dairy,45,6,281,Walk-in
2026-03-19,Sugar,Grocery,47,45,280,Regular
2026-03-19,Oil,Grocery,41,120,282,Regular
2026-03-19,Biscuits,Snacks,44,20,283,Regular
2026-03-19,Soap,Personal Care,49,35,280,Regular
2026-03-19,Tea,Beverages,45,80,281,Walk-in
2026-03-19,Coffee,Beverages,43,150,284,Walk-in
2026-03-20,Milk,Dairy,50,50,274,Regular
2026-03-20,Bread,Bakery,45,40,280,Regular
2026-03-20,Rice,Grocery,48,60,281,Regular
2026-03-20,Eggs,Dairy,51,6,276,Walk-in
2026-03-20,Sugar,Grocery,42,45,283,Regular
2026-03-20,Oil,Grocery,43,120,281,Regular
2026-03-20,Biscuits,Snacks,47,20,281,Regular
2026-03-20,Soap,Personal Care,46,35,281,Regular
2026-03-20,Tea,Beverages,46,80,281,Walk-in
2026-03-20,Coffee,Beverages,50,150,280,Walk-in
2026-03-21,Milk,Dairy,52,50,268,Regular
2026-03-21,Bread,Bakery,48,40,277,Regular
2026-03-21,Rice,Grocery,44,60,283,Regular
2026-03-21,Eggs,Dairy,43,6,282,Walk-in
2026-03-21,Sugar,Grocery,49,45,279,Regular
2026-03-21,Oil,Grocery,46,120,280,Regular
2026-03-21,Biscuits,Snacks,45,20,282,Regular
2026-03-21,Soap,Personal Care,44,35,282,Regular
2026-03-21,Tea,Beverages,49,80,279,Walk-in
2026-03-21,Coffee,Beverages,48,150,281,Walk-in
2026-03-22,Milk,Dairy,49,50,272,Walk-in
2026-03-22,Bread,Bakery,46,40,279,Regular
2026-03-22,Rice,Grocery,45,60,282,Walk-in
2026-03-22,Eggs,Dairy,44,6,283,Regular
2026-03-22,Sugar,Grocery,40,45,284,Walk-in
2026-03-22,Oil,Grocery,48,120,277,Walk-in
2026-03-22,Biscuits,Snacks,42,20,284,Regular
2026-03-22,Soap,Personal Care,47,35,281,Walk-in
2026-03-22,Tea,Beverages,51,80,277,Regular
2026-03-22,Coffee,Beverages,46,150,282,Walk-in
2026-03-23,Milk,Dairy,47,50,276,Regular
2026-03-23,Bread,Bakery,49,40,276,Regular
2026-03-23,Rice,Grocery,42,60,284,Regular
2026-03-23,Eggs,Dairy,46,6,281,Walk-in
2026-03-23,Sugar,Grocery,45,45,281,Regular
2026-03-23,Oil,Grocery,39,120,283,Regular
2026-03-23,Biscuits,Snacks,50,20,279,Regular
2026-03-23,Soap,Personal Care,43,35,283,Regular
2026-03-23,Tea,Beverages,47,80,280,Walk-in
2026-03-23,Coffee,Beverages,44,150,283,Walk-in
2026-03-24,Milk,Dairy,48,50,275,Regular
2026-03-24,Bread,Bakery,47,40,277,Regular
2026-03-24,Rice,Grocery,46,60,282,Regular
2026-03-24,Eggs,Dairy,48,6,279,Walk-in
2026-03-24,Sugar,Grocery,41,45,283,Regular
2026-03-24,Oil,Grocery,50,120,275,Regular
2026-03-24,Biscuits,Snacks,44,20,283,Regular
2026-03-24,Soap,Personal Care,45,35,282,Regular
2026-03-24,Tea,Beverages,43,80,282,Walk-in
2026-03-24,Coffee,Beverages,49,150,280,Walk-in
2026-03-25,Milk,Dairy,50,50,271,Walk-in
2026-03-25,Bread,Bakery,43,40,281,Regular
2026-03-25,Rice,Grocery,49,60,280,Walk-in
2026-03-25,Eggs,Dairy,47,6,280,Regular
2026-03-25,Sugar,Grocery,44,45,282,Walk-in
2026-03-25,Oil,Grocery,42,120,280,Walk-in
2026-03-25,Biscuits,Snacks,46,20,281,Regular
2026-03-25,Soap,Personal Care,48,35,280,Walk-in
2026-03-25,Tea,Beverages,50,80,278,Regular
2026-03-25,Coffee,Beverages,45,150,281,Walk-in
2026-03-26,Milk,Dairy,46,50,277,Regular
2026-03-26,Bread,Bakery,50,40,276,Regular
2026-03-26,Rice,Grocery,43,60,283,Regular
2026-03-26,Eggs,Dairy,45,6,282,Walk-in
2026-03-26,Sugar,Grocery,48,45,280,Regular
2026-03-26,Oil,Grocery,44,120,280,Regular
2026-03-26,Biscuits,Snacks,47,20,280,Regular
2026-03-26,Soap,Personal Care,46,35,281,Regular
2026-03-26,Tea,Beverages,42,80,281,Walk-in
2026-03-26,Coffee,Beverages,48,150,281,Walk-in
2026-03-27,Milk,Dairy,52,50,268,Regular
2026-03-27,Bread,Bakery,44,40,279,Regular
2026-03-27,Rice,Grocery,47,60,281,Regular
2026-03-27,Eggs,Dairy,50,6,276,Walk-in
2026-03-27,Sugar,Grocery,39,45,284,Regular
2026-03-27,Oil,Grocery,41,120,281,Regular
2026-03-27,Biscuits,Snacks,49,20,279,Regular
2026-03-27,Soap,Personal Care,43,35,283,Regular
2026-03-27,Tea,Beverages,44,80,282,Walk-in
2026-03-27,Coffee,Beverages,47,150,282,Walk-in
2026-03-28,Milk,Dairy,48,50,274,Walk-in
2026-03-28,Bread,Bakery,46,40,278,Regular
2026-03-28,Rice,Grocery,51,60,276,Walk-in
2026-03-28,Eggs,Dairy,49,6,277,Regular
2026-03-28,Sugar,Grocery,40,45,283,Walk-in
2026-03-28,Oil,Grocery,45,120,279,Walk-in
2026-03-28,Biscuits,Snacks,43,20,282,Regular
2026-03-28,Soap,Personal Care,47,35,280,Walk-in
2026-03-28,Tea,Beverages,46,80,280,Regular
2026-03-28,Coffee,Beverages,50,150,279,Walk-in
2026-03-29,Milk,Dairy,49,50,273,Regular
2026-03-29,Bread,Bakery,47,40,276,Regular
2026-03-29,Rice,Grocery,45,60,280,Regular
2026-03-29,Eggs,Dairy,46,6,279,Walk-in
2026-03-29,Sugar,Grocery,43,45,281,Regular
2026-03-29,Oil,Grocery,40,120,282,Regular
2026-03-29,Biscuits,Snacks,48,20,280,Regular
2026-03-29,Soap,Personal Care,44,35,281,Regular
2026-03-29,Tea,Beverages,98,80,158,Walk-in
2026-03-29,Coffee,Beverages,105,150,140,Regular
2026-03-30,Milk,Dairy,102,50,142,Regular
2026-03-30,Bread,Bakery,89,40,142,Walk-in
2026-03-30,Rice,Grocery,91,60,149,Regular
2026-03-30,Eggs,Dairy,93,6,142,Walk-in
2026-03-30,Sugar,Grocery,103,45,144,Regular
2026-03-30,Oil,Grocery,104,120,145,Regular
2026-03-30,Biscuits,Snacks,100,20,146,Regular
2026-03-30,Soap,Personal Care,90,35,142,Walk-in
2026-03-30,Tea,Beverages,89,80,145,Walk-in
2026-03-30,Coffee,Beverages,104,150,150,Walk-in`;

export function parseCSVData() {
  const lines = rawCSVData.trim().split('\n');
  const headers = lines[0].split(',');
  const data = [];

  for (let i = 1; i < lines.length; i++) {
    const obj = {};
    const line = lines[i].split(',');
    for (let j = 0; j < headers.length; j++) {
      const key = headers[j].trim();
      const value = line[j] ? line[j].trim() : '';
      
      // Convert numeric values
      if (key === 'Quantity_Sold' || key === 'Price' || key === 'Stock_Left') {
        obj[key] = parseInt(value) || 0;
      } else {
        obj[key] = value;
      }
    }
    data.push(obj);
  }

  return data;
}

export function getProcessedData() {
  const rawData = parseCSVData();

  // Daily sales aggregation
  const dailySalesMap = {};
  const productSalesMap = {};
  const categoryMap = {};
  const customerTypeMap = {};

  rawData.forEach((row) => {
    const date = row.Date;
    const revenue = row.Quantity_Sold * row.Price;

    // Daily aggregation
    if (!dailySalesMap[date]) {
      dailySalesMap[date] = { 
        date, 
        quantity: 0, 
        revenue: 0, 
        transactions: 0,
        categoriesBreakdown: {},
        customerTypesBreakdown: {}
      };
    }
    dailySalesMap[date].quantity += row.Quantity_Sold;
    dailySalesMap[date].revenue += revenue;
    dailySalesMap[date].transactions += 1;

    // Category breakdown for this day
    if (!dailySalesMap[date].categoriesBreakdown[row.Category]) {
      dailySalesMap[date].categoriesBreakdown[row.Category] = { 
        category: row.Category, 
        revenue: 0, 
        quantity: 0 
      };
    }
    dailySalesMap[date].categoriesBreakdown[row.Category].revenue += revenue;
    dailySalesMap[date].categoriesBreakdown[row.Category].quantity += row.Quantity_Sold;

    // Customer type breakdown for this day
    if (!dailySalesMap[date].customerTypesBreakdown[row.Customer_Type]) {
      dailySalesMap[date].customerTypesBreakdown[row.Customer_Type] = { 
        type: row.Customer_Type, 
        revenue: 0, 
        quantity: 0 
      };
    }
    dailySalesMap[date].customerTypesBreakdown[row.Customer_Type].revenue += revenue;
    dailySalesMap[date].customerTypesBreakdown[row.Customer_Type].quantity += row.Quantity_Sold;

    // Product aggregation
    const product = row.Product_Name;
    if (!productSalesMap[product]) {
      productSalesMap[product] = {
        name: product,
        category: row.Category,
        totalQuantity: 0,
        totalRevenue: 0,
        avgPrice: row.Price,
        stockLeft: row.Stock_Left,
        transactions: 0,
      };
    }
    productSalesMap[product].totalQuantity += row.Quantity_Sold;
    productSalesMap[product].totalRevenue += revenue;
    productSalesMap[product].transactions += 1;
    productSalesMap[product].stockLeft = row.Stock_Left; // Latest stock

    // Category aggregation
    const category = row.Category;
    if (!categoryMap[category]) {
      categoryMap[category] = { category, quantity: 0, revenue: 0 };
    }
    categoryMap[category].quantity += row.Quantity_Sold;
    categoryMap[category].revenue += revenue;

    // Customer type aggregation
    const customerType = row.Customer_Type;
    if (!customerTypeMap[customerType]) {
      customerTypeMap[customerType] = { type: customerType, quantity: 0, revenue: 0, count: 0 };
    }
    customerTypeMap[customerType].quantity += row.Quantity_Sold;
    customerTypeMap[customerType].revenue += revenue;
    customerTypeMap[customerType].count += 1;
  });

  const dailySales = Object.values(dailySalesMap)
    .map(day => ({
      ...day,
      categoriesBreakdown: Object.values(day.categoriesBreakdown),
      customerTypesBreakdown: Object.values(day.customerTypesBreakdown)
    }))
    .sort((a, b) => new Date(a.date) - new Date(b.date));
  const products = Object.values(productSalesMap).sort((a, b) => b.totalRevenue - a.totalRevenue);
  const categories = Object.values(categoryMap).sort((a, b) => b.revenue - a.revenue);
  const customerTypes = Object.values(customerTypeMap);

  // Calculate KPIs
  const totalRevenue = dailySales.reduce((sum, d) => sum + d.revenue, 0);
  const totalQuantity = dailySales.reduce((sum, d) => sum + d.quantity, 0);
  const totalTransactions = dailySales.reduce((sum, d) => sum + d.transactions, 0);
  const avgOrderValue = totalRevenue / totalTransactions;

  // Top performing product
  const topProduct = products[0];
  const worstProduct = products[products.length - 1];

  return {
    rawData,
    dailySales,
    products,
    categories,
    customerTypes,
    kpis: {
      totalRevenue: Math.round(totalRevenue),
      totalQuantity,
      totalTransactions,
      avgOrderValue: Math.round(avgOrderValue),
      uniqueDays: dailySales.length,
      uniqueProducts: products.length,
      uniqueCategories: categories.length,
    },
    topProduct,
    worstProduct,
  };
}
