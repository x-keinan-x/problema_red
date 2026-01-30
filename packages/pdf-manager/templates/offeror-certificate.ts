export const offerorCertificateTemplate = `
<html>
  <head>
    <meta charset="utf-8" />
    <style>
      body { font-family: Arial, sans-serif; font-size: 11px; color: #000; }
      .grid { display: grid; grid-template-columns: 1.1fr 1fr; gap: 6px; }
      .header-box { border: 1px solid #000; padding: 8px; height: 100%; }
      .header-left small { display: block; line-height: 1.2; }
      .folio-box { border: 2px solid #000; text-align: right; padding: 8px; }
      .folio-number { font-size: 13px; font-weight: normal; color: #000; }
      .header-meta { display: flex; justify-content: space-between; margin-top: 6px; font-size: 10px; }
      .title { text-align: center; font-weight: bold; margin: 8px 0 2px; }
      table { width: 100%; border-collapse: collapse; margin-top: 16px; }
      td, th { border: 1px solid #000; padding: 2px; vertical-align: top; font-size: 11px; }
      .data-cell { border-top: none !important; border-right: none !important; border-bottom: none !important; }
      th.section-title { background: #fff; text-align: left; font-weight: bold; font-size: 10px; }
      .label { width: 160px; }
      .no-border { border: none !important; }
      .note { font-size: 10px; margin-top: 8px; }
      .signature { margin-top: 18px; }
    </style>
  </head>
  <body>
    <div class="grid">
      <div class="header-left">
        <div style="display:flex; gap:8px; align-items:flex-start;">
          <img src="{{logoUrl}}" alt="Logo" style="width:120px; height:80px; object-fit: contain;" />
      <div>
        <div><strong>CORPORACIÓN RED DE ALIMENTOS</strong></div>
            <small><strong>R.U.T.: 65.020.518-9</strong> </small>
            <small><strong>GIRO: REALIZACIÓN DE PROGRAMAS DE ACCIÓN SOCIAL EN BENEFICIO EXCLUSIVO DE LOS SECTORES DE MAYOR NECESIDAD</strong></small>
            <small><strong>NÚMERO DE REGISTRO: 32 DEL 10 DE FEBRERO DE 2010</strong></small>
            <small><strong>CASA MATRIZ: Av. Bicentenario 3883, Oficina 502, Vitacura, Santiago</strong></small>
            <small><strong>SUCURSAL SANTIAGO: Presidente Jorge Alessandri 11.500, San Bernardo, Santiago</strong></small>
          </div>
        </div>
      </div>
      <div class="header-right">
        <div style="text-align:right; font-weight:bold;"><strong>RESOLUCIÓN EXENTA Nº 15 DEL 24.01.24</strong></div>
        <div style="text-align:right; font-weight:bold;"><strong>CERTIFICADO ACREDITACIÓN RECEPCIÓN DE PRODUCTOS<br/>CUYA COMERCIALIZACIÓN SE HA VUELTO INVIABLE</strong></div>
        <div style="margin-top:6px;">
          <table style="width:50%; margin-left:auto; border-collapse:collapse; border: 1px solid #000;">
            <tr>
              <td style="width: 35%; border-right: 1px solid #000; padding: 4px; vertical-align: middle;"><small><strong>Nº FOLIO:</strong></small></td>
              <td style="width: 65%; padding: 4px; text-align: center; vertical-align: middle;"><span class="folio-number"><strong>Nº</strong> {{certificateNumber}}</span></td>
            </tr>
          </table>
          <table style="width:100%; border-collapse:collapse; border: 1px solid #000; margin-top: 4px;">
            <tr>
              <td style="width: 50%; border-right: 1px solid #000; border-bottom: 1px solid #000; padding: 4px; text-align: center;"><small><strong>CIUDAD</strong></small></td>
              <td style="width: 50%; border-right: 1px solid #000; border-bottom: 1px solid #000; padding: 4px; text-align: center;"><small><strong>FECHA DE EMISIÓN</strong></small></td>
            </tr>
            <tr>
              <td style="width: 50%; border-right: 1px solid #000; padding: 4px; font-size: 11px; text-align:center;">{{city}}</td>
              <td style="width: 50%; border-right: 1px solid #000; padding: 4px; font-size: 11px; text-align:center;">{{certificateDate}}</td>
            </tr>
          </table>
        </div>
      </div>
    </div>

    <table>
      <tr>
        <th colspan="2" class="section-title" style="text-align: left;"><small><strong>INFORMACIÓN INSTITUCIÓN SIN FINES DE LUCRO RECEPTORA DE PRODUCTOS (EMISOR CERTIFICADO)</strong></small></th>
      </tr>
      <tr>
        <td style="width: 25%; border-right: 1px solid #000; border-bottom: 1px solid #000;"><small><strong>NOMBRE O RAZÓN SOCIAL</strong></small></td>
        <td style="width: 75%; border-bottom: none; border-top: none;"><small>{{receiverInstitution.name}}</small></td>
      </tr>
      <tr>
        <td style="border-right: 1px solid #000; border-bottom: 1px solid #000;"><small><strong>R.U.T</strong></small></td>
        <td style="border-bottom: none; border-top: none;"><small>{{receiverInstitution.rut}}</small></td>
      </tr>
      <tr>
        <td style="border-right: 1px solid #000; border-bottom: 1px solid #000;"><small><strong>DOMICILIO Y COMUNA</strong></small></td>
        <td style="border-bottom: none; border-top: none;"><small>{{receiverInstitution.address}}</small></td>
      </tr>
      <tr>
        <td style="border-right: 1px solid #000; border-bottom: 1px solid #000;"><small><strong>NOMBRE REPRESENTANTE LEGAL</strong></small></td>
        <td style="border-bottom: none; border-top: none;"><small>{{receiverInstitution.legalRepresentativeName}}</small></td>
      </tr>
      <tr>
        <td style="border-right: 1px solid #000;"><small><strong>R.U.T REP. LEGAL</strong></small></td>
        <td style="border-top: none;"><small>{{receiverInstitution.legalRepresentativeRut}}</small></td>
      </tr>
    </table>

    <table>
      <tr>
        <th colspan="2" class="section-title" style="text-align: left;"><small><strong>INFORMACIÓN DE INSTITUCIÓN QUE ENTREGA PRODUCTOS</strong></small></th>
      </tr>
      <tr>
        <td style="width: 25%; border-right: 1px solid #000; border-bottom: 1px solid #000;"><small><strong>NOMBRE O RAZÓN SOCIAL</strong></small></td>
        <td style="width: 75%; border-bottom: none; border-top: none;"><small>{{deliverInstitution.name}}</small></td>
      </tr>
      <tr>
        <td style="border-right: 1px solid #000; border-bottom: 1px solid #000;"><small><strong>R.U.T</strong></small></td>
        <td style="border-bottom: none; border-top: none;"><small>{{deliverInstitution.rut}}</small></td>
      </tr>
      <tr>
        <td style="border-right: 1px solid #000; border-bottom: 1px solid #000;"><small><strong>DOMICILIO Y COMUNA</strong></small></td>
        <td style="border-bottom: none; border-top: none;"><small>{{deliverInstitution.address}}</small></td>
      </tr>
      <tr>
        <td style="border-right: 1px solid #000; border-bottom: 1px solid #000;"><small><strong>NOMBRE REPRESENTANTE LEGAL</strong></small></td>
        <td style="border-bottom: none; border-top: none;"><small>{{deliverInstitution.legalRepresentativeName}}</small></td>
      </tr>
      <tr>
        <td style="border-right: 1px solid #000;"><small><strong>R.U.T REP. LEGAL</strong></small></td>
        <td style="border-top: none;"><small>{{deliverInstitution.legalRepresentativeRut}}</small></td>
      </tr>
    </table>

    <table>
      <tr>
        <th colspan="2" class="section-title" style="text-align: left;"><small><strong>INFORMACIÓN INSTITUCIÓN SIN FINES DE LUCRO DISTRIBUIDORA (INTERMEDIARIA)</strong></small></th>
      </tr>
      <tr>
        <td style="width: 25%; border-right: 1px solid #000; border-bottom: 1px solid #000;"><small><strong>NOMBRE O RAZÓN SOCIAL</strong></small></td>
        <td style="width: 75%; border-bottom: none; border-top: none;"><small>{{intermediaryInstitution.name}}</small></td>
      </tr>
      <tr>
        <td style="border-right: 1px solid #000; border-bottom: 1px solid #000;"><small><strong>R.U.T</strong></small></td>
        <td style="border-bottom: none; border-top: none;"><small>{{intermediaryInstitution.rut}}</small></td>
      </tr>
      <tr>
        <td style="border-right: 1px solid #000; border-bottom: 1px solid #000;"><small><strong>DOMICILIO Y COMUNA</strong></small></td>
        <td style="border-bottom: none; border-top: none;"><small>{{intermediaryInstitution.address}}</small></td>
      </tr>
      <tr>
        <td style="border-right: 1px solid #000; border-bottom: 1px solid #000;"><small><strong>NOMBRE REPRESENTANTE LEGAL</strong></small></td>
        <td style="border-bottom: none; border-top: none;"><small>{{intermediaryInstitution.legalRepresentativeName}}</small></td>
      </tr>
      <tr>
        <td style="border-right: 1px solid #000;"><small><strong>R.U.T REP. LEGAL</strong></small></td>
        <td style="border-top: none;"><small>{{intermediaryInstitution.legalRepresentativeRut}}</small></td>
      </tr>
    </table>

    <table>
      <tr>
        <th colspan="4" class="section-title" style="text-align: center;"><small><strong>INFORMACIÓN DE GUÍAS DE DESPACHO ASOCIADAS</strong></small></th>
      </tr>
      <tr>
        <th style="width: 25%; border-right: 1px solid #000; border-bottom: 1px solid #000; text-align: left;"><small><strong>TIPO GUÍA DESPACHO</strong></small></th>
        <th style="width: 25%; border-right: 1px solid #000; border-bottom: 1px solid #000; text-align: left;"><small><strong>FOLIO</strong></small></th>
        <th style="width: 25%; border-right: 1px solid #000; border-bottom: 1px solid #000; text-align: left;"><small><strong>FECHA DE EMISIÓN</strong></small></th>
        <th style="width: 25%; border-bottom: 1px solid #000; text-align: left;"><small><strong>FECHA DE RECEPCIÓN</strong></small></th>
      </tr>
      {{#each (padArray dispatchGuides 20)}}
      <tr>
        {{#if this.guideType}}
        {{#if @last}}
        <td style="text-align: left; border-right: 1px solid #000; border-top: none;"><small>{{this.guideType}}</small></td>
        <td style="text-align: left; border-right: 1px solid #000; border-top: none;"><small>{{this.guideNumber}}</small></td>
        <td style="text-align: left; border-right: 1px solid #000; border-top: none;"><small>{{this.guideDate}}</small></td>
        <td style="text-align: left; border-top: none;"><small>{{this.receptionDate}}</small></td>
        {{else}}
        <td style="text-align: left; border-right: 1px solid #000; border-bottom: none; border-top: none"><small>{{this.guideType}}</small></td>
        <td style="text-align: left; border-right: 1px solid #000; border-bottom: none; border-top: none"><small>{{this.guideNumber}}</small></td>
        <td style="text-align: left; border-right: 1px solid #000; border-bottom: none; border-top: none"><small>{{this.guideDate}}</small></td>
        <td style="text-align: left; border-bottom: none; border-top: none"><small>{{this.receptionDate}}</small></td>
        {{/if}}
        {{else}}
        {{#if @last}}
        <td style="text-align: left; border-right: 1px solid #000; border-top: none;"><small>&nbsp;</small></td>
        <td style="text-align: left; border-right: 1px solid #000; border-top: none;"><small>&nbsp;</small></td>
        <td style="text-align: left; border-right: 1px solid #000; border-top: none;"><small>&nbsp;</small></td>
        <td style="text-align: left; border-top: none;"><small>&nbsp;</small></td>
        {{else}}
        <td style="text-align: left; border-right: 1px solid #000; border-bottom: none; border-top: none"><small>&nbsp;</small></td>
        <td style="text-align: left; border-right: 1px solid #000; border-bottom: none; border-top: none"><small>&nbsp;</small></td>
        <td style="text-align: left; border-right: 1px solid #000; border-bottom: none; border-top: none"><small>&nbsp;</small></td>
        <td style="text-align: left; border-bottom: none; border-top: none"><small>&nbsp;</small></td>
        {{/if}}
        {{/if}}
      </tr>
      {{/each}}
    </table>

    <div class="note">
      <strong>La institución receptora certifica que de acuerdo a las Guías de Despacho antes indicadas, se ha recibido productos cuya comercialización es inviable, de acuerdo a la normativa vigente.</strong>
    </div>

    <table class="signature" style="width:100%; border-collapse:collapse;">
      <tr>
        <th colspan="2" class="section-title" style="text-align: left;"><small><strong>INFORMACIÓN PERSONA QUE CERTIFICA LA RECEPCIÓN DE LOS PRODUCTOS</strong></small></th>
      </tr>
      <tr>
        <td style="width: 25%; border-right: 1px solid #000; border-bottom: 1px solid #000;"><small><strong>NOMBRE O RAZÓN SOCIAL</strong></small></td>
        <td style="width: 75%; border-bottom: none; border-top: none;"><small>{{certifierName}}</small></td>
      </tr>
      <tr>
        <td style="border-right: 1px solid #000;"><small><strong>R.U.T</strong></small></td>
        <td style="border-bottom: none; border-top: none;"><small>{{certifierRut}}</small></td>
      </tr>
      <tr>
        <td style="border-right: 1px solid #000;"><small><strong>FIRMA</strong></small></td>
        <td style="height:48px; border-top: none;">&nbsp;</td>
      </tr>
    </table>

    <div style="margin-top: 20px; text-align: right; font-size: 11px;">
      <strong>TRIPLICADO: CONTROL INTERNO</strong>
    </div>
  </body>
</html>
`
