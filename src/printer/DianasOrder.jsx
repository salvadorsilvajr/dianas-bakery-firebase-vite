import React from "react";
import logo from "../assets/dianasLogo.jpg";

const escapeHtml = (str = "") =>
  String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;"); // Protects single-quoted attributes

const PrintList = (data = [], logo) => {
  console.log(data);
  if (data) {
    const grandTotal = data.items.reduce(
      (sum, item) => sum + item.price * item.qty,
      0,
    );
    const rows = data.items
      .map((item) => {
        const totalLine = item.price * item.qty;
        return `
      <tr>
        <td style="border: 1px solid #000; padding: 8px;">${escapeHtml(item.title)}</td>
        <td style="border: 1px solid #000; padding: 8px;">${escapeHtml(Number(item.price || 0).toFixed(2))}</td>
        <td style="border: 1px solid #000; padding: 8px;">${escapeHtml(item.qty)}</td>
        <td style="border: 1px solid #000; padding: 8px;">${escapeHtml(totalLine.toFixed(2))}</td>
      </tr>
    `;
      })
      .join("");

    const printWindow = window.open("", "_blank", "width=800,height=600");
    if (!printWindow) return;

    printWindow.document.documentElement.innerHTML = `
    <head>
      <title>Diana's Bakery Online Order</title>
      <style>
        body { font-family: sans-serif; padding: 16px; }
        table { border-collapse: collapse; width: 100%; }
        th, td { border: 1px solid #000; padding: 8px; text-align: right; }
      </style>
    </head>
          <header className="mb-8 w-full flex items-center justify-between border-b-2 border-gray-800 pb-4">
          <div className="flex flex-row items-center gap-4">
            <img 
              src=${logo} 
              alt="Company Logo" 
              className="h-12 w-auto object-contain" 
            />
            <div>
              <h1 className="text-2xl font-bold text-gray-900">DIANAS BAKERY # 2</h1>
             <h3 className="text-2xl font-bold text-gray-900">Folio : ${data.Folio} </h3>
            </div>
          </div>
        </header>
    <body>
      <table>
        <thead>
          <tr>
            <th>Name</th>
            <th>Price</th>
            <th>cantidad</th>
            <th>Total</th>
          </tr>
        </thead>
        <tbody>${rows}</tbody>
        <tr> 
          <th> TOTAL  </th>
          <th></th>
          <th></th>
          <th>${grandTotal.toFixed(2)}</th>
        </tr>
      </table>
    </body>
  `;
    printWindow.document.close();

    printWindow.focus();
    printWindow.onafterprint = () => printWindow.close();
    printWindow.print();
  } else {
    <p>Loading....</p>;
  }
};

export default PrintList;
