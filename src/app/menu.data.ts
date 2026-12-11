// Catálogo transcrito del PDF (diciembre 2026). Reemplazar por la API cuando exista el backend.
export interface Producto { id: string; nombre: string; desc: string; precio: number; img?: string; opciones?: string[] }
export interface Categoria { id: string; nombre: string; img?: string; productos: Producto[] }
const ACOMP = ['Ensalada', 'Tequeños'], COLA = ['Inca Kola', 'Coca Cola'], PE = 'Papas + ensalada';
// Formato: nombre | descripción | precio | foto | opciones (separadas por /)
function cat(id: string, nombre: string, img: string, filas: string): Categoria {
  return { id, nombre, img: img || undefined, productos: filas.trim().split('\n').map((f, i) => {
    const [n, d, p, foto, op] = f.trim().split('|');
    return { id: `${id}-${i}`, nombre: n, desc: d === '=' ? PE : d, precio: +p, img: foto ? `img/${foto}.jpg` : undefined,
      opciones: op === 'A' ? ACOMP : op === 'C' ? COLA : op?.split('/') };
  }) };
}
export const CARTA: Categoria[] = [
cat('ofertas', 'Ofertas', 'ofertas', `
Pollo + 1/4|1 pollo a la leña + 1/4 + papas + cremas|80||A
Pollo + gaseosa|1 pollo + gaseosa 1.5 L + papas + cremas|80||A
Pollo + chaufa|1 pollo + chaufa de pollo + gaseosa 1.5 L + papas + cremas|90||A
Ofertón pollo + 1/4|1 pollo + 1/4 + gaseosa 1.5 L + papas|90||A
Ofertón pollo + 1/2|1 pollo + 1/2 con papas + gaseosa 1.5 L|110||A
1 pollo solo|Pollo a la leña + cremas|50`),
cat('pollo', 'Pollo a la leña', '', `
1 pollo a la leña|Papas + cremas|65|pollo|A
1/2 pollo a la leña|Papas + cremas|35|medio|A
1/4 pollo a la leña|Papas + cremas|20|cuarto|A`),
cat('mostros', 'Mostros', '', `
Mostro|1/4 de pollo + chaufa + papas + ensalada|25|mostro
Sabrosito|1/8 de pollo + hot dog + chaufa + papas|18|sabrosito
Mostrito|1/8 de pollo + chaufa + papas + ensalada|15|mostrito
Mostro a lo pobre|1/4 de pollo + chaufa + huevo + plátano|27|pobre`),
cat('carnes', 'Carnes', 'carnes', `
Chuleta a la parrilla|=|20
Churrasco a la parrilla|=|25
Bisteck a la parrilla|=|20
Bife ancho 250 g|=|45
Lomo fino 250 g|=|50
Lomo fino con ensalada de champiñones||55
Costilla de cerdo BBQ|=|30`),
cat('pechugas', 'Pechugas', 'pechuga', `
Pierna deshuesada|=|18
Pechuga a la parrilla|=|20
Pechuga al orégano|=|20
Pechuga light|Con ensalada|20
Pechuga al limón|=|20
Pechuga en salsa de champiñones|=|25
Pechuga cordon bleu|Jamón + queso|25
Pechuga a la campesina|Jamón + tocino + queso + papas + ensalada|25`),
cat('parrillas', 'Parrillas', '', `
Parrilla familiar|1/4 de pollo + 2 chorizos + 1 churrasco + 2 chuletas + 3 anticuchos + mollejitas + papas + ensalada + jarra de limonada|80|parrilla
Parrilla para 2|1/4 de pollo + chorizo + churrasco + chuleta + 2 anticuchos + papas + ensalada + jarra de limonada|60|parrilla2`),
cat('sopas', 'Sopas y mixtos', 'sopas', `
Dieta de pollo||15
Sustancia de pollo||15
Minuta de pollo||15
Minuta de carne||15
Mixto de molleja|Molleja + 2 anticuchos + chorizo + papas + ensalada + cremas|25|mixtos
Mixto de 1/4 de pollo|1/4 de pollo + 1 anticucho + chorizo + papas + ensalada + cremas|25`),
cat('piqueos', 'Piqueos', 'piqueos', `
Anticucho de corazón|2 anticuchos + papas + ensalada|18
Brochetas de pollo|2 palitos + papas + ensalada|18
Mollejita a la parrilla|230 g + papas + ensalada|18
Nuggets de pollo|=|15
Chorizo a la parrilla|3 chorizos + papas + ensalada|15
Porción de papas||20
1/2 porción de papas||15
Porción de arroz||3
Salchipapa clásica||12
Salchipapa especial|Hot dog + huevo + papas + ensalada|15`),
cat('ensaladas', 'Ensaladas', 'ensalada', `
Ensalada Popeye|Lechuga + tomate + queso + espinaca|12
Ensalada clásica|Lechuga + tomate + pepino + zanahoria|10`),
cat('criollos', 'Criollos', 'criollos', `
Lomo a lo pobre|Papas + arroz + huevo + plátano|25
Lomo saltado|Papas + arroz|20
Tallarín saltado||20||Pollo/Carne
Filete a lo pobre|Arroz + papas + huevo + plátanos + ensalada|25
Bisteck a lo pobre|Arroz + papas + huevo + plátanos + ensalada|25
Saltado de pollo|Papas + arroz|20
Tallarín verde con 1/4 de pollo||20
Tallarín verde con bisteck||25
Chaufa de pollo||20
Arroz chaufa de carne||22
Chaufa de chorizo||20
Chaufa de cecina||25
Aeropuerto de pollo||20
Aeropuerto de carne||22
Aeropuerto de chorizo||20
Aeropuerto de cecina||25`),
cat('bebidas', 'Bebidas', 'bebidas', `
Jarra de limonada frozen||22
Jarra de limonada americana||18
Jarra de chicha||18
Jarra de maracuyá||18
Gaseosa 1.5 L||15||C
Gaseosa 600 ml||5||C
Agua mineral||2.5
Café||4
Té||3
Anís||3
Manzanilla||3`),
cat('bar', 'Vinos y tragos', '', `
Vino Tacama rosé||35
Vino Tabernero rosé||35
Vino Tabernero borgoña||30
Vino Casillero del Diablo||40
Vino Santiago Queirolo||25
Jarra de sangría especial|Vino Queirolo|40
1/2 jarra de sangría especial||20
Jarra de sangría|Vino de la casa|20
Pisco sour||12
Piña colada||13
Algarrobina||15
Chilcano de pisco||10
Ponche de malta||10
Amor en llamas||15
Primavera||15
Cuba libre||14
Daiquiri de durazno||15
Daiquiri de limón||15`),
];
