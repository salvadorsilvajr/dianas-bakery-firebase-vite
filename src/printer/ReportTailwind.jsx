import React from "react";
import logo from "../assets/dianasLogo.jpg";

export default function ReportTailwind(data) {
  console.log(data);
  // Fallback in case data or items isn't loaded yet
  const items = data.forma.items || [];
  const folio = data.forma.Folio || 0;
  const fecha = data.forma.fecha || "";
  const clienteName = data.forma.cliente ? data.forma.cliente.clienteName : "";
  const address = data.forma.cliente ? data.forma.cliente.address : "";

  const handlePopupPrint = () => {
    // Convert relative Vite/Webpack logo path into an absolute URL so the Blob window can find it
    const absoluteLogoUrl = new URL(logo, window.location.origin).href;

    const formattedDate = new Date(fecha).toLocaleDateString("en-US", {
      month: "long",
      day: "numeric",
      year: "numeric",
    });

    // Calculate grand total
    const grandTotal = items.reduce(
      (sum, item) => sum + Number(item.price || 0) * Number(item.qty || 0),
      0,
    );

    // Build table rows from your array
    const tableRows = items
      .map((item, index) => {
        const price = Number(item.price || 0);
        const qty = Number(item.qty || 0);
        const totalLine = price * qty;

        return `
          <tr class="border-b border-gray-200 ${index % 2 === 1 ? "bg-gray-50" : ""} break-inside-avoid">
            <td class="py-2.5 px-3 font-medium text-gray-900">${item.title}</td>
            <td class="py-2.5 px-3 text-gray-700">$${price.toFixed(2)}</td>
            <td class="py-2.5 px-3 text-gray-600">${qty || "-"}</td>
            <td class="py-2.5 px-3 text-right font-mono text-gray-900">$${totalLine.toFixed(2)}</td>
          </tr>
        `;
      })
      .join("");

    const reportHtml = `
      <!DOCTYPE html>
      <html>
        <head>
          <title>Report</title>
          <script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4"></script>
          <style>
            @media print {
              @page { size: letter; margin: 15mm; }
              body { 
                -webkit-print-color-adjust: exact !important; 
                print-color-adjust: exact !important; 
              }
            }
          </style>
        </head>
        <body class="p-8 bg-white text-gray-800">
          <!-- Header with Logo -->
          <header class="flex items-center justify-between border-b-2 border-gray-900 pb-4 mb-6">
            <div class="flex items-center gap-4">
              <img id="report-logo" src="${absoluteLogoUrl}" alt="Logo" class="h-14 w-auto object-contain" />
              <div>
                <h1 class="text-2xl font-bold uppercase tracking-wide text-gray-900">Diana's Bakery # 2</h1>
                 <h3 class="text-left text-lg font-bold uppercase tracking-wide text-gray-900">${clienteName}</h3>
                <div class"flex flex-row justify-between">
                  <h3>${address}</h3>
                  <h3>Folio : ${folio} </h3>
                </div>
                <p class="text-xs text-gray-500">Fecha: ${formattedDate}</p>
              </div>
            </div>
            <div class"flex justify-between">
             
              <p class="text-right text-sm font-semibold">Total Items: ${items.length}</p>
            </div>
          </header>

          <!-- Array Table -->
          <table class="w-full text-left border-collapse text-sm">
            <thead>
              <tr class="bg-gray-600 text-white uppercase text-xs tracking-wider">
                <th class="py-3 px-3">Nombre</th>
                <th class="py-3 px-3">Precio</th>
                <th class="py-3 px-3">Cantidad</th>
                <th class="py-3 px-3 text-right">Total</th>
              </tr>
            </thead>
            <tbody>
              ${tableRows}
            </tbody>
            <tfoot>
              <tr class="border-t-2 border-gray-900 font-bold text-base">
                <td colspan="3" class="py-3 px-3 text-right uppercase">Grand Total:</td>
                <td class="py-3 px-3 text-right font-mono">$${grandTotal.toFixed(2)}</td>
              </tr>
            </tfoot>
          </table>

          <script>
            window.onload = () => {
              setTimeout(() => {
                window.print();
                window.close();
              }, 500);
            };
          </script>
        </body>
      </html>
    `;

    // 1. Create a Blob from the HTML string
    const blob = new Blob([reportHtml], { type: "text/html" });
    const blobUrl = URL.createObjectURL(blob);

    // 2. Open the popup directly with the Blob URL
    const printWindow = window.open(blobUrl, "_blank", "width=900,height=700");

    if (!printWindow) {
      alert("Please allow pop-ups to print the report.");
      URL.revokeObjectURL(blobUrl);
      return;
    }

    // 3. Clean up memory after the window loads
    printWindow.onload = () => {
      URL.revokeObjectURL(blobUrl);
    };
  };

  return (
    <button
      type="button"
      onClick={handlePopupPrint}
      className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 cursor-pointer"
    >
      Print / Save PDF
    </button>
  );
}
