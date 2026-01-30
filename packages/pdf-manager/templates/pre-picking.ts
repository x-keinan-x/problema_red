export const prePickingTemplate = `
<html>
  <head>
    <meta charset="utf-8" />
    <style>
      body { font-family: Arial, sans-serif; font-size: 11px; color: #000; }
      .page { page-break-after: always; }
      .page:last-child { page-break-after: auto; }
      .header-card { border: 1px solid #000; padding: 12px; margin-bottom: 16px; }
      .title { font-weight: bold; font-size: 16px; margin-bottom: 8px; }
      .header-info { font-size: 11px; margin-bottom: 4px; }
      .header-info:last-child { margin-bottom: 0; }
      .header-label { font-weight: bold; }
      table { width: 100%; border-collapse: collapse; margin-top: 16px; }
      th, td { border: 1px solid #000; padding: 4px; text-align: left; font-size: 11px; }
      th { background: #f0f0f0; font-weight: bold; text-align: center; }
      td { text-align: left; }
      .text-center { text-align: center; }
      .sublocation-cell-empty { border-top: none; border-bottom: none; }
      .sublocation-cell-empty-last { border-top: none; }
      .sublocation-cell-no-bottom { border-bottom: none; }
    </style>
  </head>
  <body>
    {{#each items}}
    <div class="page">
      <div class="header-card">
        <div class="title">Pre Picking</div>
        <div class="header-info">
          <span class="header-label">Fecha de retiro:</span>
          <span>{{this.withdrawalDate}}</span>
        </div>
        <div class="header-info">
          <span class="header-label">Impreso por:</span>
          <span>{{this.userName}}</span>
        </div>
        <div class="header-info">
          <span class="header-label">Ubicación:</span>
          <span>{{this.locationName}}</span>
        </div>
      </div>

      <table>
        <thead>
          <tr>
            <th>SubUbicación</th>
            <th>Producto</th>
            <th>Sku</th>
            <th>Glosa</th>
            <th>Cantidad</th>
            <th>Divisible por</th>
            <th>Embalajes</th>
            <th>Fecha Vencimiento</th>
          </tr>
        </thead>
        <tbody>
          {{#each this.skus}}
          <tr>
            {{#if (shouldShowSublocation this.sublocationName @index ../this.skus)}}
            <td class="{{#if (hasNextSameSublocation this.sublocationName @index ../this.skus)}}sublocation-cell-no-bottom{{/if}}">{{this.sublocationName}}</td>
            {{else}}
            <td class="{{#if (isLastRow @index ../this.skus)}}sublocation-cell-empty-last{{else}}sublocation-cell-empty{{/if}}"></td>
            {{/if}}
            <td>{{this.productName}}</td>
            <td>{{this.skuCode}}</td>
            <td>{{this.gloss}}</td>
            <td class="text-center">{{this.quantity}}</td>
            <td class="text-center">{{this.divisible}}</td>
            <td class="text-center">{{this.packagings}}</td>
            <td class="text-center">{{this.dueDate}}</td>
          </tr>
          {{/each}}
        </tbody>
      </table>
    </div>
    {{/each}}
  </body>
</html>
`
