export class Serializer {
  // Objeto a JSON
  static aJSON(obj) {
    return JSON.stringify(obj, null, 2);
  }

  // JSON a objeto
  static deJSON(texto) {
    return JSON.parse(texto);
  }

  // Objeto a XML simple (formato básico)
  static aXML(obj, indent = 2) {
    const pad = ' '.repeat(indent);
    let xml = '';
    for (const [key, value] of Object.entries(obj)) {
      const tipo = typeof value;
      if (tipo === 'object' && value !== null && !Array.isArray(value)) {
        xml += `${pad}<${key}>\n${this.aXML(value, indent + 2).trim()}\n${pad}</${key}>\n`;
      } else if (Array.isArray(value)) {
        xml += `${pad}<${key}>\n`;
        value.forEach(item => {
          xml += `${this.aXML({ item }, indent + 2).trim()}\n`;
        });
        xml += `${pad}</${key}>\n`;
      } else {
        xml += `${pad}<${key}>${value}</${key}>\n`;
      }
    }
    return xml;
  }

  // XML a objeto (básico)
  static deXML(texto) {
    const parser = new DOMParser();
    const xml = parser.parseFromString(texto, 'text/xml');
    const result = {};
    const elementos = xml.querySelectorAll('*');
    elementos.forEach(el => {
      const clave = el.nodeName;
      const valor = el.textContent;
      if (resultado[clave]) {
        if (!Array.isArray(resultado[clave])) {
          resultado[clave] = [resultado[clave]];
        }
        resultado[clave].push(valor);
      } else {
        resultado[clave] = valor;
      }
    });
    return resultado;
  }
}