export const pickingTemplate = `
<html>
  <head>
    <meta charset="utf-8" />
    <style>
      body { font-family: Arial, sans-serif; font-size: 11px; color: #000; }
      .page { page-break-after: always; padding: 20px; }
      .page:last-child { page-break-after: auto; }
      
      .header-section { margin-bottom: 20px; display: flex; justify-content: space-between; }
      .title { font-weight: bold; font-size: 18px; margin-bottom: 12px; }
      .info-row { margin-bottom: 6px; font-size: 12px; }
      .info-label { font-weight: bold; }

      .general-info { flex: 1; }
      .time-inputs { width: 250px; margin-left: 20px; }
      .time-input-row { margin-bottom: 8px; display: flex; align-items: center; }
      .time-input-label { font-weight: bold; font-size: 11px; width: 100px; }
      .time-input-field { border: 1px solid #000; padding: 4px 6px; font-size: 11px; width: 120px; }

      .info-table { width: 100%; border-collapse: collapse; margin: 16px 0; }
      .info-table td { border: 1px solid #000; padding: 8px; font-size: 12px; }
      .info-table .label-cell { font-weight: bold; width: 30%; }
      .info-table .value-cell { width: 70%; }
      
      .products-table { width: 100%; border-collapse: collapse; margin-top: 20px; }
      .products-table th, .products-table td { border: 1px solid #000; padding: 6px; text-align: left; font-size: 10px; }
      .products-table th { background: #f0f0f0; font-weight: bold; text-align: center; }
      .products-table td { text-align: left; }
      .text-center { text-align: center; }
      
      .signatures-section { margin-top: 100px; display: flex; justify-content: space-between; }
      .signature-box { text-align: center; width: 30%; }
      .signature-line { border-top: 1px solid #000; padding-top: 4px; font-size: 10px; }
    </style>
  </head>
  <body>
    {{#each items}}
    <div class="page">
      <div class="header-section">
        <div class="general-info">
          <div class="title">Picking</div>
          <div class="info-row">
            <span class="info-label">Generado:</span>
            <span>{{this.generatedDate}}</span>
          </div>
          <div class="info-row">
            <span class="info-label">Impreso por:</span>
            <span>{{this.printedBy}}</span>
          </div>
          <div class="info-row">
            <span class="info-label">Organización Social:</span>
            <span>{{this.socialOrganizationName}}</span>
          </div>
          <div class="info-row">
            <span class="info-label">Centros:</span>
            <span>{{this.centerNames}}</span>
          </div>
          <div class="info-row">
            <span class="info-label">Solicitudes:</span>
            <span>{{this.requestIds}}</span>
          </div>
          <div class="info-row">
            <span class="info-label">Fecha de retiro:</span>
            <span>{{this.withdrawalDate}}</span>
          </div>
          <div class="info-row">
            <span class="info-label">Hora de retiro:</span>
            <span>{{this.withdrawalTime}}</span>
          </div>
        </div>

        <div class="time-inputs">
          <div class="time-input-row">
            <span class="time-input-label">Hora inicio:</span>
            <div class="time-input-field">&nbsp;</div>
          </div>
          <div class="time-input-row">
            <span class="time-input-label">Hora termino:</span>
            <div class="time-input-field">&nbsp;</div>
          </div>
          <div class="time-input-row">
            <span class="time-input-label">Hora revisión:</span>
            <div class="time-input-field">&nbsp;</div>
          </div>
          <div class="time-input-row">
            <span class="time-input-label">Hora entrega:</span>
            <div class="time-input-field">&nbsp;</div>
          </div>
        </div>
      </div>
      
      <table class="products-table">
        <thead>
          <tr>
            <th>Producto</th>
            <th>SKU</th>
            <th>Glosa</th>
            <th>Cantidad</th>
            <th>Divisible por</th>
            <th>Embalajes</th>
            <th>Fecha Vencimiento</th>
          </tr>
        </thead>
        <tbody>
          {{#each this.products}}
          <tr>
            <td>{{this.productName}}</td>
            <td class="text-center">{{this.skuCode}}</td>
            <td>{{this.gloss}}</td>
            <td class="text-center">{{this.quantity}}</td>
            <td class="text-center">{{this.divisible}}</td>
            <td class="text-center">{{this.packagings}}</td>
            <td class="text-center">{{this.dueDate}}</td>
          </tr>
          {{/each}}
        </tbody>
      </table>
      
      <div class="signatures-section">
        <div class="signature-box">
          <div class="signature-line">V° B° Entidad Receptora</div>
        </div>
        <div class="signature-box">
          <div class="signature-line">V° B° Preparador de Pedido</div>
        </div>
        <div class="signature-box">
          <div class="signature-line">V° B° Jefe de Bodega</div>
        </div>
      </div>
    </div>
    {{/each}}
  </body>
</html>
`
