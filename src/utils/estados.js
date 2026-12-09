export const ESTADOS = [
  { valor: 'PENDIENTE', texto: 'Pendiente' },
  { valor: 'EN_CURSO', texto: 'En curso' },
  { valor: 'ENTREGADA', texto: 'Entregada' },
]

export const MODULOS = ['AD', 'DI', 'PDAU', 'PMDM', 'PSP', 'SGE']

export const textoEstado = (valor) => ESTADOS.find((e) => e.valor === valor)?.texto ?? valor
