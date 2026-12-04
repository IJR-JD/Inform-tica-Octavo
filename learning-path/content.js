window.TI8LearningPath=[
  {
    "id": 1,
    "title": "Excel · primeros pasos",
    "goal": "Reconocer la estructura y el propósito de una hoja de cálculo; introducir datos con precisión.",
    "summary": "Un libro de Excel contiene una o más hojas. Cada hoja se organiza en columnas identificadas por letras y filas numeradas. La intersección es una celda con una dirección como B3. Una celda puede contener texto, números o fórmulas. El contenido original se distingue del resultado calculado.",
    "figure": "cell",
    "project": "Crea una tabla con producto, cantidad y precio.",
    "items": [
      {
        "kind": "sheet",
        "title": "Direcciones de celdas",
        "concept": "Una dirección identifica la intersección de una columna y una fila. El contenido de una celda no modifica su dirección.",
        "example": "C3 significa columna C, fila 3; puedes escribir el texto INVENTARIO allí.",
        "task": "Escribe PAPELERÍA en C4 y 12 en B2.",
        "seed": {
          "A1": "Empresa",
          "A2": "Unidades"
        },
        "targets": {
          "C4": {
            "value": "PAPELERÍA"
          },
          "B2": {
            "value": 12
          }
        },
        "hint": "Localiza primero la letra de columna y luego el número de fila."
      },
      {
        "kind": "sheet",
        "title": "Datos y cálculos",
        "concept": "El texto describe y el número permite operar. Una fórmula usa = y referencias.",
        "example": "Si B2=3 y C2=2000, =B2*C2 devuelve 6000.",
        "task": "Completa A2 con Lápiz, B2 con 5 y D2 con el subtotal.",
        "seed": {
          "A1": "Producto",
          "B1": "Cantidad",
          "C1": "Precio COP",
          "D1": "Subtotal COP",
          "C2": "1200"
        },
        "targets": {
          "A2": {
            "value": "Lápiz"
          },
          "B2": {
            "value": 5
          },
          "D2": {
            "formula": "=B2*C2",
            "value": 6000
          }
        },
        "hint": "Usa * para multiplicar cantidad por precio."
      },
      {
        "kind": "sheet",
        "title": "Total de registros",
        "concept": "SUMA opera sobre un intervalo de celdas contiguas; los dos puntos indican sus extremos.",
        "example": "=SUMA(B2:B4) suma tres valores. Un cambio de origen modifica el total.",
        "task": "Completa B5 con una fórmula que sume las tres cantidades.",
        "seed": {
          "A1": "Día",
          "B1": "Unidades",
          "A2": "Lun",
          "B2": "7",
          "A3": "Mar",
          "B3": "11",
          "A4": "Mié",
          "B4": "9",
          "A5": "Total"
        },
        "targets": {
          "B5": {
            "formula": "=SUMA(B2:B4)",
            "value": 27
          }
        },
        "hint": "Usa el rango B2:B4."
      }
    ]
  },
  {
    "id": 2,
    "title": "Operaciones y fórmulas",
    "goal": "Realizar operaciones aritméticas mediante fórmulas con referencias.",
    "summary": "Una fórmula comienza con =. Los operadores son + para suma, - para resta, * para multiplicación y / para división. El orden de las operaciones importa: primero paréntesis, luego multiplicación/división y finalmente suma/resta. Se recomienda referenciar celdas en vez de repetir números para facilitar cambios.",
    "figure": "formulas",
    "project": "Calcula el precio total de una compra con cantidad × precio unitario.",
    "items": [
      {
        "kind": "sheet",
        "title": "Ingresos por venta",
        "concept": "Multiplicar cantidad por precio obtiene el ingreso bruto de una venta. Las unidades se cancelan y quedan pesos.",
        "example": "4 unidades × 2500 COP/unidad = 10000 COP.",
        "task": "Calcula D2 y D3 con referencias a cantidades y precios.",
        "seed": {
          "A1": "Artículo",
          "B1": "Cantidad",
          "C1": "Precio COP",
          "D1": "Ingreso COP",
          "A2": "Agenda",
          "B2": "8",
          "C2": "3500",
          "A3": "Regla",
          "B3": "5",
          "C3": "1800"
        },
        "targets": {
          "D2": {
            "formula": "=B2*C2",
            "value": 28000
          },
          "D3": {
            "formula": "=B3*C3",
            "value": 9000
          }
        },
        "hint": "Multiplica las columnas B y C de cada fila."
      },
      {
        "kind": "sheet",
        "title": "Existencias y costo unitario",
        "concept": "La resta modela una salida de inventario; la división distribuye un costo total entre unidades. El divisor debe ser positivo.",
        "example": "Si hay 30 y salen 8, quedan 22. Un paquete de 12000 con 6 unidades cuesta 2000 por unidad.",
        "task": "Calcula B4 (existencias) y E4 (costo unitario).",
        "seed": {
          "A2": "Inicial",
          "B2": "40",
          "A3": "Salidas",
          "B3": "17",
          "A4": "Final",
          "D2": "Costo COP",
          "E2": "18000",
          "D3": "Unidades",
          "E3": "9",
          "D4": "Costo unit."
        },
        "targets": {
          "B4": {
            "formula": "=B2-B3",
            "value": 23
          },
          "E4": {
            "formula": "=E2/E3",
            "value": 2000
          }
        },
        "hint": "La resta conserva el orden; divide el costo por la cantidad."
      },
      {
        "kind": "sheet",
        "title": "Operaciones combinadas",
        "concept": "La multiplicación y división preceden a la suma; los paréntesis permiten agrupar una expresión.",
        "example": "=B2*C2+B3*C3 suma dos subtotales sin escribir valores fijos.",
        "task": "Calcula D4, el total de dos ventas, con una sola fórmula.",
        "seed": {
          "A1": "Producto",
          "B1": "Cantidad",
          "C1": "Precio",
          "A2": "Cuaderno",
          "B2": "3",
          "C2": "4200",
          "A3": "Carpeta",
          "B3": "4",
          "C3": "2500",
          "A4": "Total"
        },
        "targets": {
          "D4": {
            "formula": "=B2*C2+B3*C3",
            "value": 22600
          }
        },
        "hint": "Multiplica cada par y suma los dos productos."
      }
    ]
  },
  {
    "id": 3,
    "title": "Errores y depuración",
    "goal": "Diagnosticar errores de datos, referencias y cálculos.",
    "summary": "Los errores más habituales son división por cero, referencias inexistentes y argumentos que no se pueden interpretar como números. Un modelo puede funcionar técnicamente y, aun así, producir conclusiones equivocadas si sus datos de entrada están mal registrados.",
    "figure": "errors",
    "project": "Corrige una hoja con errores introducidos deliberadamente.",
    "items": [
      {
        "kind": "sheet",
        "title": "División entre cero",
        "concept": "El error #DIV/0! aparece al dividir entre cero. Corrige el dato de origen si el divisor debe representar una cantidad válida.",
        "example": "Un costo de 24000 distribuido entre 0 productos no tiene costo unitario definido.",
        "task": "El inventario real es de 6 unidades: corrige B3 y conserva la fórmula de B4.",
        "seed": {
          "A2": "Costo",
          "B2": "36000",
          "A3": "Unidades",
          "B3": "0",
          "A4": "Costo unit.",
          "B4": "=B2/B3"
        },
        "targets": {
          "B3": {
            "value": 6
          },
          "B4": {
            "formula": "=B2/B3",
            "value": 6000
          }
        },
        "hint": "No reemplaces B4 con 6000; corrige su divisor."
      },
      {
        "kind": "sheet",
        "title": "Referencia equivocada",
        "concept": "Una fórmula sintácticamente válida puede dar un resultado incorrecto si usa otra celda. Contrasta contra el cálculo manual.",
        "example": "Si el saldo es 20−7, tomar una celda de 9 por error produce 11 en lugar de 13.",
        "task": "Repara D2 para calcular B2 menos C2.",
        "seed": {
          "A1": "Artículo",
          "B1": "Inicial",
          "C1": "Vendidas",
          "D1": "Saldo",
          "A2": "Marcador",
          "B2": "33",
          "C2": "12",
          "D2": "=B2-C3",
          "C3": "5"
        },
        "targets": {
          "D2": {
            "formula": "=B2-C2",
            "value": 21
          }
        },
        "hint": "Identifica la fila de la venta; no borres los datos."
      },
      {
        "kind": "sheet",
        "title": "Referencia circular",
        "concept": "Una celda no debe depender directa o indirectamente de su propio resultado; una referencia circular impide calcular el valor.",
        "example": "Si C2 contiene =C2+B2, debe reemplazarse por una expresión que no dependa de C2.",
        "task": "En D2 calcula el ingreso multiplicando B2 y C2.",
        "seed": {
          "B2": "4",
          "C2": "6500",
          "D2": "=D2+B2"
        },
        "targets": {
          "D2": {
            "formula": "=B2*C2",
            "value": 26000
          }
        },
        "hint": "D2 es el resultado, no una entrada."
      }
    ]
  },
  {
    "id": 4,
    "title": "Gráficos y decisiones",
    "goal": "Seleccionar la representación apropiada de datos.",
    "summary": "Los gráficos facilitan identificar categorías dominantes, cambios temporales y proporciones. Las barras comparan categorías; las líneas muestran evolución; los gráficos circulares representan proporciones de un total cuando sus categorías suman 100 %. Siempre define título, unidad y origen de datos.",
    "figure": "chart",
    "project": "Grafica ventas semanales e identifica el producto más vendido.",
    "items": [
      {
        "kind": "sheet",
        "title": "Totales y comparación",
        "concept": "Antes de graficar, comprueba que las categorías sean comparables y compartan unidades.",
        "example": "Un gráfico de barras con 12, 18 y 9 unidades compara productos; no mezcla unidades con pesos.",
        "task": "Calcula B5 y D2 (máximo). Observa el gráfico actualizado.",
        "seed": {
          "A1": "Producto",
          "B1": "Unidades",
          "A2": "Papel",
          "B2": "18",
          "A3": "Tijera",
          "B3": "24",
          "A4": "Cinta",
          "B4": "15",
          "A5": "Total",
          "D1": "Máximo"
        },
        "targets": {
          "B5": {
            "formula": "=SUMA(B2:B4)",
            "value": 57
          },
          "D2": {
            "formula": "=MAX(B2:B4)",
            "value": 24
          }
        },
        "hint": "SUMA agrega; MAX identifica el mayor valor."
      },
      {
        "kind": "choice",
        "title": "Elegir la representación",
        "concept": "Las barras comparan categorías, las líneas muestran una serie temporal y un circular representa partes de un total.",
        "example": "Para ventas de lunes a viernes, una línea ayuda a apreciar la evolución.",
        "task": "¿Qué gráfico conviene para comparar las unidades vendidas de cuatro productos en marzo?",
        "options": [
          "Línea con eje de fechas sin fechas",
          "Barras con categorías y unidades",
          "Circular de ingresos y unidades mezclados"
        ],
        "answer": 1,
        "hint": "Las categorías son independientes y tienen la misma unidad."
      },
      {
        "kind": "sheet",
        "title": "Interpretar una diferencia",
        "concept": "Una diferencia absoluta mide cuántas unidades separan dos categorías. No es un porcentaje.",
        "example": "Si A vendió 30 y B 18, A superó a B en 12 unidades.",
        "task": "Calcula D2: cuántas unidades más vendió B que A.",
        "seed": {
          "A1": "Producto",
          "B1": "Unidades",
          "A2": "A",
          "B2": "21",
          "A3": "B",
          "B3": "37",
          "A4": "C",
          "B4": "12",
          "D1": "Diferencia"
        },
        "targets": {
          "D2": {
            "formula": "=B3-B2",
            "value": 16
          }
        },
        "hint": "Resta la menor cantidad de la mayor."
      }
    ]
  },
  {
    "id": 5,
    "title": "Proyecto · emprendimiento",
    "goal": "Aplicar hojas de cálculo a ventas, costos y decisiones.",
    "summary": "En un registro comercial, el subtotal resulta de cantidad × precio unitario. El total agrupa subtotales. Una tabla bien diseñada diferencia datos, fórmulas, unidades y conclusiones para que una tercera persona pueda verificarla.",
    "figure": "project",
    "project": "Desarrolla una hoja de cálculo para una tienda.",
    "items": [
      {
        "kind": "sheet",
        "title": "Modelo de ventas",
        "concept": "El ingreso de una venta es cantidad por precio. Distingue las columnas de entrada de las calculadas y registra pesos colombianos como números.",
        "example": "Una venta de 3 agendas a 5000 COP genera 15000 COP de ingresos; no equivale a la utilidad.",
        "task": "Calcula D2:D3 y D4 (total de ingresos).",
        "seed": {
          "A1": "Producto",
          "B1": "Cantidad",
          "C1": "Precio COP",
          "D1": "Ingreso COP",
          "A2": "Jugo",
          "B2": "8",
          "C2": "4000",
          "A3": "Sandwich",
          "B3": "5",
          "C3": "7000",
          "A4": "Total"
        },
        "targets": {
          "D2": {
            "formula": "=B2*C2",
            "value": 32000
          },
          "D3": {
            "formula": "=B3*C3",
            "value": 35000
          },
          "D4": {
            "formula": "=SUMA(D2:D3)",
            "value": 67000
          }
        },
        "hint": "Cada fila debe tener su propia fórmula.",
        "vocabulary": "Ingreso, cantidad, precio unitario, subtotal",
        "procedure": "Distingue las entradas (cantidad y precio) del resultado. Multiplica una fila a la vez; suma los subtotales solo después. Si cambia una cantidad, el total debe actualizarse.",
        "mistake": "Sumar precios unitarios o introducir valores calculados como números fijos.",
        "evidence": "Tabla de ventas con subtotales y total en COP.",
        "theoryCheck": {
          "kind": "choice",
          "task": "Se venden 6 cuadernos a 3500 COP. ¿Cuál es el ingreso bruto?",
          "options": [
            "21000 COP",
            "9500 COP",
            "3500 COP"
          ],
          "answer": 0,
          "hint": "Multiplica cantidad por precio."
        }
      },
      {
        "kind": "sheet",
        "title": "Costo, utilidad y margen",
        "concept": "En un modelo simple, utilidad = ingresos menos costo de mercancía y gastos. El margen es la utilidad dividida entre los ingresos, si son positivos.",
        "example": "Ingresos 100000, costos 60000 y gastos 10000 generan 30000 de utilidad; margen 30%.",
        "task": "Calcula B5 (utilidad) y B6 (margen como número decimal).",
        "seed": {
          "A2": "Ingresos COP",
          "B2": "150000",
          "A3": "Costo COP",
          "B3": "85000",
          "A4": "Gastos COP",
          "B4": "25000",
          "A5": "Utilidad",
          "A6": "Margen"
        },
        "targets": {
          "B5": {
            "formula": "=B2-B3-B4",
            "value": 40000
          },
          "B6": {
            "formula": "=B5/B2",
            "value": 0.26666666666666666
          }
        },
        "hint": "Resta ambos costos; divide el resultado entre ingresos.",
        "vocabulary": "Costo directo, gasto operativo, utilidad, margen",
        "procedure": "Clasifica los costos de los bienes vendidos y los gastos del negocio sin contarlos dos veces. Resta ambas categorías a los ingresos. Divide la utilidad por los ingresos, no por los costos. Formatea el cociente como porcentaje; si los ingresos son cero, informa que el margen no está definido.",
        "mistake": "Confundir ingresos con utilidad o incluir IVA cobrado como ingreso propio.",
        "evidence": "Informe con ingresos, costos, gastos, utilidad y margen.",
        "theoryCheck": {
          "kind": "choice",
          "task": "Ingresos 80000, costo 45000 y gastos 15000. ¿Cuál es la utilidad?",
          "options": [
            "35000 COP",
            "20000 COP",
            "65000 COP"
          ],
          "answer": 1,
          "hint": "Resta costo y gastos al ingreso."
        }
      },
      {
        "kind": "sheet",
        "title": "Escenario y sensibilidad",
        "concept": "Un modelo vinculado recalcula sus salidas cuando una entrada cambia. Comparar escenarios exige conservar los supuestos y la unidad.",
        "example": "Si el precio permanece en 4000 y las unidades pasan de 5 a 7, los ingresos crecen de 20000 a 28000.",
        "task": "Actualiza B3 a 12 (escenario nuevo), calcula D2:D3 y D4 (aumento de ingresos).",
        "seed": {
          "A1": "Escenario",
          "B1": "Unidades",
          "C1": "Precio",
          "D1": "Ingreso",
          "A2": "Base",
          "B2": "8",
          "C2": "3500",
          "A3": "Nuevo",
          "B3": "8",
          "C3": "3500",
          "A4": "Aumento"
        },
        "targets": {
          "B3": {
            "value": 12
          },
          "D2": {
            "formula": "=B2*C2",
            "value": 28000
          },
          "D3": {
            "formula": "=B3*C3",
            "value": 42000
          },
          "D4": {
            "formula": "=D3-D2",
            "value": 14000
          }
        },
        "hint": "Conserva el escenario base; cambia únicamente la cantidad nueva.",
        "vocabulary": "Escenario base, variable de entrada, sensibilidad",
        "procedure": "Copia el escenario base a otra fila, cambia una única entrada, calcula cada ingreso con su propia referencia y compara nuevo menos base. Una diferencia negativa indica una reducción. Conserva precio, moneda y período para que la comparación sea válida.",
        "mistake": "Cambiar simultáneamente precio y cantidad sin documentarlo.",
        "evidence": "Dos escenarios y una diferencia verificable.",
        "theoryCheck": {
          "kind": "choice",
          "task": "El precio fijo es 3000 COP; las ventas pasan de 5 a 9 unidades. ¿Cuánto aumenta el ingreso?",
          "options": [
            "27000 COP",
            "15000 COP",
            "12000 COP"
          ],
          "answer": 2,
          "hint": "Calcula (9−5) × 3000."
        }
      }
    ]
  },
  {
    "id": 6,
    "title": "Referencias de celdas",
    "goal": "Diferenciar referencias relativas y absolutas al reutilizar fórmulas.",
    "summary": "Las referencias relativas se desplazan al copiar una fórmula a otra fila o columna. Una referencia absoluta como $B$2 mantiene la misma celda en Excel. Esta herramienta educativa admite referencias sencillas y el signo $, pero no implementa todavía el arrastre de relleno.",
    "figure": "references",
    "project": "Construye dos fórmulas con referencias diferentes.",
    "items": [
      {
        "kind": "sheet",
        "title": "Referencias relativas",
        "concept": "Una referencia relativa ajusta su fila y columna al copiar. La dirección se escribe sin signos $.",
        "example": "Copiar =B2*C2 una fila abajo produce =B3*C3.",
        "task": "Completa D2 y D3 con las fórmulas de cada fila.",
        "seed": {
          "A1": "Artículo",
          "B1": "Cantidad",
          "C1": "Precio",
          "D1": "Total",
          "A2": "A",
          "B2": "3",
          "C2": "2000",
          "A3": "B",
          "B3": "7",
          "C3": "1500"
        },
        "targets": {
          "D2": {
            "formula": "=B2*C2",
            "value": 6000
          },
          "D3": {
            "formula": "=B3*C3",
            "value": 10500
          }
        },
        "hint": "El número de fila cambia; las columnas permanecen.",
        "vocabulary": "Referencia relativa, copia, desplazamiento",
        "procedure": "Escribe una fórmula en una fila y comprueba qué columnas y filas utiliza. Al copiar una fila hacia abajo, aumenta en uno las referencias relativas. Si copias hacia la derecha, también se desplaza la letra de columna. Comprueba los resultados con datos distintos.",
        "mistake": "Copiar resultados fijos en lugar de fórmulas.",
        "evidence": "Dos subtotales calculados con referencias de filas diferentes.",
        "theoryCheck": {
          "kind": "choice",
          "task": "Si copias =B2*C2 una fila hacia abajo, ¿qué fórmula resulta?",
          "options": [
            "=B2*C2",
            "=B3*C3",
            "=$B$2*$C$2"
          ],
          "answer": 1,
          "hint": "Las referencias relativas se desplazan."
        }
      },
      {
        "kind": "sheet",
        "title": "Referencias absolutas",
        "concept": "$E$1 fija columna E y fila 1 al copiar. Es una referencia, no un símbolo de moneda.",
        "example": "Con una tasa de 10% en E1, =B2*$E$1 obtiene el descuento de B2.",
        "task": "Calcula C2 y C3 (descuentos). Usa la tasa fija E1 de 15%.",
        "seed": {
          "A1": "Producto",
          "B1": "Precio",
          "C1": "Descuento",
          "E1": "0,15",
          "A2": "A",
          "B2": "20000",
          "A3": "B",
          "B3": "40000"
        },
        "targets": {
          "C2": {
            "formula": "=B2*$E$1",
            "value": 3000
          },
          "C3": {
            "formula": "=B3*$E$1",
            "value": 6000
          }
        },
        "hint": "Fija E1 con dos signos $ en ambas expresiones.",
        "vocabulary": "Referencia absoluta, constante, tasa",
        "procedure": "Registra la tasa como decimal o porcentaje en una celda independiente. Escribe $ delante de la columna y de la fila en esa referencia. Copia la fórmula a otra fila y verifica que cambie el precio referenciado pero no la tasa.",
        "mistake": "Escribir 15 en lugar de 15% o fijar la celda incorrecta.",
        "evidence": "Dos descuentos calculados con una sola tasa fija.",
        "theoryCheck": {
          "kind": "choice",
          "task": "La tasa está en F1. ¿Qué referencia la mantiene fija al copiar en cualquier dirección?",
          "options": [
            "F1",
            "F$1",
            "$F$1"
          ],
          "answer": 2,
          "hint": "Fija tanto la columna como la fila."
        }
      },
      {
        "kind": "choice",
        "title": "Referencias mixtas",
        "concept": "$B2 fija columna B y permite variar fila; B$2 fija fila 2 y permite variar columna.",
        "example": "Al copiar =$B2*C$1 una columna a la derecha y una fila abajo, resulta =$B3*D$1.",
        "task": "Si copias =$A3*B$1 una columna a la derecha y una fila abajo, ¿qué expresión obtienes?",
        "options": [
          "=$B4*C$2",
          "=$A3*B$1",
          "=$A4*C$1"
        ],
        "answer": 2,
        "hint": "Las partes precedidas por $ no se desplazan.",
        "vocabulary": "Referencia mixta, fila fija, columna fija",
        "procedure": "Separa la letra de columna y el número de fila. Si hay $ antes de una parte, esa parte no cambia al copiar. Aplica el desplazamiento horizontal a la letra y vertical al número solamente donde corresponda.",
        "mistake": "Creer que $A3 fija toda la dirección.",
        "evidence": "Traducción manual de una fórmula con referencias mixtas.",
        "theoryCheck": {
          "kind": "choice",
          "task": "Copia =$C2*D$1 una columna a la derecha y una fila hacia abajo. ¿Cuál es el resultado?",
          "options": [
            "=$C3*E$1",
            "=$D3*E$2",
            "=$C2*D$1"
          ],
          "answer": 0,
          "hint": "Solo se mueven los componentes sin $."
        }
      }
    ]
  },
  {
    "id": 7,
    "title": "Funciones estadísticas básicas",
    "goal": "Calcular y explicar medidas descriptivas.",
    "summary": "SUMA agrega valores; PROMEDIO obtiene su media aritmética; MIN y MAX muestran extremos. Estas funciones permiten analizar registros de ventas, consumo o gastos. El conjunto de celdas se indica con dos direcciones separadas por dos puntos.",
    "figure": "stats",
    "project": "Analiza ingresos de cinco días y compara media y máximo.",
    "items": [
      {
        "kind": "sheet",
        "title": "SUMA y PROMEDIO",
        "concept": "La suma agrega valores; la media aritmética divide la suma por el número de observaciones numéricas. No es el máximo.",
        "example": "Para 4, 6 y 8: SUMA=18 y PROMEDIO=6.",
        "task": "Calcula D2 (suma) y D3 (promedio) de cinco registros.",
        "seed": {
          "A1": "Día",
          "B1": "Ventas",
          "A2": "L",
          "B2": "12",
          "A3": "M",
          "B3": "18",
          "A4": "X",
          "B4": "20",
          "A5": "J",
          "B5": "15",
          "A6": "V",
          "B6": "25",
          "C2": "Suma",
          "C3": "Media"
        },
        "targets": {
          "D2": {
            "formula": "=SUMA(B2:B6)",
            "value": 90
          },
          "D3": {
            "formula": "=PROMEDIO(B2:B6)",
            "value": 18
          }
        },
        "hint": "Usa el mismo rango para las dos funciones.",
        "vocabulary": "Rango, observación, suma, media aritmética",
        "procedure": "Organiza los registros numéricos en una columna. Selecciona el intervalo que contiene únicamente los datos y calcula SUMA y PROMEDIO. La media es la suma dividida por la cantidad de números; una celda vacía no equivale a un cero.",
        "mistake": "Incluir la fila de total dentro del rango o dividir entre el número de filas sin comprobar datos.",
        "evidence": "Dos funciones con el mismo intervalo y comprobación manual.",
        "theoryCheck": {
          "kind": "choice",
          "task": "Para los valores 6, 10 y 14, ¿qué devuelve PROMEDIO?",
          "options": [
            "30",
            "10",
            "14"
          ],
          "answer": 1,
          "hint": "Divide la suma entre tres."
        }
      },
      {
        "kind": "sheet",
        "title": "Extremos y dispersión",
        "concept": "MIN y MAX devuelven los extremos de un conjunto; el rango es MAX−MIN. No describes toda una distribución con un solo dato.",
        "example": "Para 8, 10 y 19, el rango es 11.",
        "task": "Calcula D2 (mínimo), D3 (máximo) y D4 (rango).",
        "seed": {
          "A1": "Día",
          "B1": "Unidades",
          "B2": "14",
          "B3": "8",
          "B4": "21",
          "B5": "17",
          "C2": "Mínimo",
          "C3": "Máximo",
          "C4": "Rango"
        },
        "targets": {
          "D2": {
            "formula": "=MIN(B2:B5)",
            "value": 8
          },
          "D3": {
            "formula": "=MAX(B2:B5)",
            "value": 21
          },
          "D4": {
            "formula": "=D3-D2",
            "value": 13
          }
        },
        "hint": "Primero calcula los extremos y luego su diferencia.",
        "vocabulary": "Mínimo, máximo, rango",
        "procedure": "Identifica el menor y el mayor valor con MIN y MAX. Calcula el rango como máximo menos mínimo. Dos conjuntos pueden tener el mismo rango y distribuciones distintas; no uses este valor como descripción completa.",
        "mistake": "Restar mínimo menos máximo o interpretar el rango como un promedio.",
        "evidence": "Tres medidas descriptivas vinculadas al mismo conjunto.",
        "theoryCheck": {
          "kind": "choice",
          "task": "En los valores 4, 9 y 15, ¿cuál es el rango?",
          "options": [
            "19",
            "15",
            "11"
          ],
          "answer": 2,
          "hint": "Máximo menos mínimo."
        }
      },
      {
        "kind": "sheet",
        "title": "Conteo condicional",
        "concept": "CONTAR cuenta celdas numéricas; CONTAR.SI cuenta las que cumplen una condición. La condición puede escribirse como texto entre comillas.",
        "example": "=CONTAR.SI(B2:B5;\">=10\") cuenta los valores al menos iguales a diez.",
        "task": "Cuenta en D2 los días con ventas >= 20 usando CONTAR.SI.",
        "seed": {
          "A1": "Día",
          "B1": "Ventas",
          "B2": "15",
          "B3": "20",
          "B4": "24",
          "B5": "19",
          "B6": "30",
          "C2": "Días >=20"
        },
        "targets": {
          "D2": {
            "formula": "=CONTAR.SI(B2:B6;\">=20\")",
            "value": 3
          }
        },
        "hint": "Usa punto y coma entre rango y criterio y comillas para el criterio.",
        "vocabulary": "Criterio, conteo condicional, comparación",
        "procedure": "Define el umbral y el operador antes de escribir la fórmula. CONTAR.SI recibe un rango y un criterio; en la configuración española se separan con punto y coma. Comprueba manualmente cuáles valores satisfacen el criterio, incluidos los iguales al umbral.",
        "mistake": "Confundir >= con > o contar el encabezado.",
        "evidence": "Conteo condicional y una lista manual de los registros que cumplen.",
        "theoryCheck": {
          "kind": "choice",
          "task": "En 12, 19, 20, 20 y 25, ¿cuántos valores cumplen >=20?",
          "options": [
            "3",
            "2",
            "1"
          ],
          "answer": 0,
          "hint": "Incluye los valores iguales a 20."
        }
      }
    ]
  },
  {
    "id": 8,
    "title": "HTML · estructura de la web",
    "goal": "Identificar la estructura semántica básica de HTML.",
    "summary": "HTML estructura información mediante etiquetas. <!doctype html> inicia un documento moderno; html lo contiene, head reúne metadatos y body contiene el contenido visible. h1 representa el título principal y p un párrafo.",
    "figure": "html",
    "project": "Construye una página de presentación y comprueba su estructura.",
    "items": [
      {
        "kind": "code",
        "title": "Documento HTML semántico",
        "concept": "HTML expresa estructura y significado: h1 es el título principal; p un párrafo. Un documento completo incluye doctype, html, head y body.",
        "example": "<h1>Club de ciencia</h1><p>Investigamos el agua.</p> muestra un título y un párrafo.",
        "task": "Crea un h1 y al menos dos párrafos con texto, dentro de main.",
        "starter": "<main>\n  <!-- Escribe tu contenido -->\n</main>",
        "checks": [
          [
            "count",
            "main h1",
            1
          ],
          [
            "min",
            "main p",
            2
          ],
          [
            "text",
            "main h1"
          ],
          [
            "textAll",
            "main p"
          ]
        ],
        "solution": "<main><h1>Mi empresa</h1><p>Vendemos útiles.</p><p>Registramos ventas.</p></main>",
        "hint": "Usa un solo h1 y dos elementos p con contenido.",
        "vocabulary": "Etiqueta, elemento, atributo, semántica",
        "procedure": "Empieza por la estructura: un título principal, texto dentro de párrafos y un contenedor main para el contenido principal. Las etiquetas de apertura y cierre delimitan el elemento. El visor trabaja con fragmentos; un archivo publicado necesita también doctype, html, head y body.",
        "mistake": "Usar h1 solo para agrandar cualquier texto o escribir párrafos sin estructura.",
        "evidence": "Fragmento semántico con título principal y dos párrafos.",
        "theoryCheck": {
          "kind": "choice",
          "task": "¿Qué elemento debe identificar el título principal de una página?",
          "options": [
            "<p>",
            "<h1>",
            "<li>"
          ],
          "answer": 1,
          "hint": "El encabezado principal es h1."
        }
      },
      {
        "kind": "code",
        "title": "Jerarquía y listas",
        "concept": "Los encabezados h2 subdividen el contenido; ul agrupa elementos sin orden y ol indica una secuencia.",
        "example": "<ul><li>Cuadernos</li><li>Reglas</li></ul> agrupa dos productos.",
        "task": "Crea una sección con h2 y una lista ul de tres productos no vacíos.",
        "starter": "<section>\n  <!-- Título y lista -->\n</section>",
        "checks": [
          [
            "count",
            "section h2",
            1
          ],
          [
            "min",
            "section ul li",
            3
          ],
          [
            "text",
            "section h2"
          ],
          [
            "textAll",
            "section ul li"
          ]
        ],
        "solution": "<section><h2>Productos</h2><ul><li>Agenda</li><li>Regla</li><li>Lápiz</li></ul></section>",
        "hint": "Cada producto debe estar en su propio li.",
        "vocabulary": "Jerarquía, encabezado, lista, elemento li",
        "procedure": "Agrupa información en secciones con h2. Usa ul cuando el orden no cambie el significado y ol cuando sí importe. Cada elemento de una lista se delimita con li dentro de ul u ol.",
        "mistake": "Colocar todos los productos en un solo li o usar saltos de línea como lista.",
        "evidence": "Sección con título y tres productos identificados.",
        "theoryCheck": {
          "kind": "choice",
          "task": "¿Cuál es el código de una lista no ordenada con dos elementos?",
          "options": [
            "<p>A B</p>",
            "<ol><li>A</li><li>B</li></ol>",
            "<ul><li>A</li><li>B</li></ul>"
          ],
          "answer": 2,
          "hint": "ul agrupa elementos sin orden."
        }
      },
      {
        "kind": "code",
        "title": "Enlace interno",
        "concept": "Un enlace href=\"#destino\" apunta a un elemento cuyo id es destino. Los id deben ser únicos.",
        "example": "<a href=\"#contacto\">Contacto</a><section id=\"contacto\">Horario</section>.",
        "task": "Crea un enlace hacia #productos y una sección con id productos y un h2.",
        "starter": "<nav></nav>\n<section></section>",
        "checks": [
          [
            "count",
            "nav a[href='#productos']",
            1
          ],
          [
            "count",
            "section#productos",
            1
          ],
          [
            "text",
            "nav a[href='#productos']"
          ],
          [
            "text",
            "section#productos h2"
          ]
        ],
        "solution": "<nav><a href=\"#productos\">Ver productos</a></nav><section id=\"productos\"><h2>Catálogo</h2></section>",
        "hint": "El href incluye #, el id no.",
        "vocabulary": "Enlace, fragmento, identificador",
        "procedure": "Crea un destino con un id único. Construye un enlace cuyo href sea # seguido de ese id. Comprueba que al activarlo el navegador vaya al destino. Escribe un texto de enlace que indique su propósito.",
        "mistake": "Confundir href con id o incluir # en el atributo id.",
        "evidence": "Menú con enlace interno y destino existente.",
        "theoryCheck": {
          "kind": "choice",
          "task": "¿Qué href enlaza con <section id=\"ventas\">?",
          "options": [
            "#ventas",
            "ventas#",
            "#section"
          ],
          "answer": 0,
          "hint": "Un fragmento usa # seguido del id."
        }
      }
    ]
  },
  {
    "id": 9,
    "title": "CSS · diseño y accesibilidad",
    "goal": "Separar estructura HTML y presentación mediante CSS.",
    "summary": "CSS utiliza selectores y declaraciones para definir propiedades visuales como color, font-size, padding y background. Una regla p { color: navy; } cambia la presentación de los párrafos sin alterar su significado.",
    "figure": "css",
    "project": "Personaliza los estilos de tu página y verifica su lectura en móvil.",
    "items": [
      {
        "kind": "code",
        "title": "Selectores y color",
        "concept": "Una regla CSS vincula un selector con declaraciones propiedad: valor. Mantén texto y estructura en HTML.",
        "example": "h1 { color: #17202b; } cambia la presentación sin cambiar el título.",
        "task": "Crea un h1 y una regla CSS para h1 con color y font-size de al menos 24px.",
        "starter": "<style>\n/* Tus reglas */\n</style>\n<h1>Mi sitio</h1>",
        "checks": [
          [
            "text",
            "h1"
          ],
          [
            "css",
            "h1",
            "color",
            "nonempty"
          ],
          [
            "css",
            "h1",
            "font-size",
            "min24"
          ]
        ],
        "solution": "<style>h1 { color: #17202b; font-size: 30px; }</style><h1>Mi sitio</h1>",
        "hint": "Declara color y tamaño dentro de una regla h1.",
        "vocabulary": "Selector, declaración, propiedad, valor",
        "procedure": "Identifica el elemento que deseas modificar y escribe una regla con llaves. Cada declaración contiene una propiedad y un valor separados por dos puntos. Separa declaraciones con punto y coma. Mantén un tamaño legible y comprueba contraste.",
        "mistake": "Usar un selector que no coincide con ningún elemento o confundir color con background-color.",
        "evidence": "Título con color y tamaño definidos por CSS.",
        "theoryCheck": {
          "kind": "choice",
          "task": "¿Qué regla modifica el color del texto de los h2?",
          "options": [
            "h2 { background: red; }",
            "h2 { color: red; }",
            "h1 { color: red; }"
          ],
          "answer": 1,
          "hint": "Selecciona h2 y usa color."
        }
      },
      {
        "kind": "code",
        "title": "Espaciado y modelo de caja",
        "concept": "Padding separa contenido y borde; margin separa elementos; border define el límite. El modelo de caja permite diseñar bloques legibles.",
        "example": "article { padding: 16px; border: 1px solid #333; } crea espacio interior.",
        "task": "Aplica a .card padding de al menos 12px y un borde sólido.",
        "starter": "<style>\n/* Estilo de la tarjeta */\n</style>\n<article class=\"card\"><h2>Producto</h2><p>Descripción</p></article>",
        "checks": [
          [
            "text",
            ".card h2"
          ],
          [
            "css",
            ".card",
            "padding-top",
            "min12"
          ],
          [
            "css",
            ".card",
            "border-top-style",
            "solid"
          ]
        ],
        "solution": "<style>.card{padding:16px;border:1px solid #333}</style><article class=\"card\"><h2>Producto</h2><p>Descripción</p></article>",
        "hint": "La clase se selecciona con un punto.",
        "vocabulary": "Padding, border, margin, clase",
        "procedure": "Selecciona la tarjeta con su clase. Aplica espacio interno para separar el contenido del borde y un borde que delimite el bloque. El margen, si lo necesitas, separa la tarjeta de sus vecinos. Comprueba que el texto no toque el borde.",
        "mistake": "Omitir el punto del selector de clase o usar solo margin para espacio interno.",
        "evidence": "Tarjeta con borde sólido y padding verificable.",
        "theoryCheck": {
          "kind": "choice",
          "task": "¿Qué propiedad crea espacio entre el contenido y el borde?",
          "options": [
            "margin",
            "width",
            "padding"
          ],
          "answer": 2,
          "hint": "Padding es espacio interior."
        }
      },
      {
        "kind": "code",
        "title": "Diseño adaptable",
        "concept": "Un contenedor de ancho fluido puede ocupar el espacio disponible sin desbordar. max-width limita el ancho en pantallas grandes.",
        "example": "main { width: 100%; max-width: 720px; box-sizing: border-box; } evita que padding incremente el ancho declarado.",
        "task": "Define main con width:100%, max-width de 600–900px y box-sizing:border-box.",
        "starter": "<style>\n/* Diseño adaptable */\n</style>\n<main><h1>Catálogo</h1><p>Contenido</p></main>",
        "checks": [
          [
            "text",
            "main h1"
          ],
          [
            "css",
            "main",
            "width",
            "100%"
          ],
          [
            "css",
            "main",
            "max-width",
            "range600900"
          ],
          [
            "css",
            "main",
            "box-sizing",
            "border-box"
          ]
        ],
        "solution": "<style>main{width:100%;max-width:760px;box-sizing:border-box}</style><main><h1>Catálogo</h1><p>Contenido</p></main>",
        "hint": "Utiliza los tres atributos de tamaño; revisa el resultado en el visor.",
        "vocabulary": "Ancho fluido, max-width, box-sizing",
        "procedure": "El ancho porcentual se calcula respecto al contenedor. max-width evita líneas excesivamente largas en pantallas grandes. border-box incluye borde y padding dentro del ancho declarado. Una prueba real debe revisar también contenido largo y pantallas pequeñas.",
        "mistake": "Fijar un ancho de 900px en una pantalla de 375px.",
        "evidence": "Contenedor fluido con límite de ancho y modelo de caja coherente.",
        "theoryCheck": {
          "kind": "choice",
          "task": "¿Qué combinación evita fijar un ancho excesivo en móviles?",
          "options": [
            "width:100%; max-width:760px; box-sizing:border-box;",
            "width:900px;",
            "min-width:900px;"
          ],
          "answer": 0,
          "hint": "Ancho fluido con límite y modelo de caja adecuado."
        }
      }
    ]
  },
  {
    "id": 10,
    "title": "Organización de un sitio web",
    "goal": "Organizar contenidos en un sitio mediante rutas, tablas e imágenes.",
    "summary": "HTML usa a para enlaces, img para imágenes y table para tablas de datos. En una imagen el atributo alt comunica contenido relevante; en un enlace href contiene el destino. Las tablas requieren encabezados identificables y datos ordenados.",
    "figure": "site",
    "project": "Construye un menú con enlaces internos.",
    "items": [
      {
        "kind": "code",
        "title": "Navegación y secciones",
        "concept": "nav identifica navegación y section agrupa contenido temático. Un menú interno debe apuntar a ids reales.",
        "example": "Un enlace a #horario requiere un elemento id=\"horario\".",
        "task": "Crea dos enlaces internos a #inicio y #ventas y las dos secciones correspondientes con h2.",
        "starter": "<nav></nav>\n<main></main>",
        "checks": [
          [
            "count",
            "nav a[href='#inicio']",
            1
          ],
          [
            "count",
            "nav a[href='#ventas']",
            1
          ],
          [
            "text",
            "section#inicio h2"
          ],
          [
            "text",
            "section#ventas h2"
          ]
        ],
        "solution": "<nav><a href=\"#inicio\">Inicio</a><a href=\"#ventas\">Ventas</a></nav><main><section id=\"inicio\"><h2>Inicio</h2></section><section id=\"ventas\"><h2>Ventas</h2></section></main>",
        "hint": "Los fragmentos deben coincidir exactamente con sus ids.",
        "vocabulary": "Navegación, sección, id, fragmento",
        "procedure": "Planifica las secciones antes de crear el menú. Asigna ids únicos y significativos. Haz que cada href apunte al destino correspondiente y utiliza títulos h2 que ayuden a entender el contenido.",
        "mistake": "Crear enlaces sin destino o repetir ids.",
        "evidence": "Menú con dos destinos reales y encabezados.",
        "theoryCheck": {
          "kind": "choice",
          "task": "Si el enlace es href=\"#datos\", ¿cuál es un destino válido?",
          "options": [
            "id=\"#datos\"",
            "id=\"datos\"",
            "class=\"datos\""
          ],
          "answer": 1,
          "hint": "id no lleva #."
        }
      },
      {
        "kind": "code",
        "title": "Tabla de datos accesible",
        "concept": "Una tabla representa datos en filas y columnas. th identifica encabezados; caption explica el propósito. No uses tablas para distribuir toda la página.",
        "example": "Una tabla de ventas puede tener caption Ventas, th Producto y th Unidades.",
        "task": "Crea una tabla con caption no vacío, dos encabezados y dos filas de datos con dos celdas cada una.",
        "starter": "<table>\n  <!-- Completa la tabla -->\n</table>",
        "checks": [
          [
            "text",
            "table caption"
          ],
          [
            "min",
            "table th",
            2
          ],
          [
            "min",
            "table tr",
            3
          ],
          [
            "min",
            "table td",
            4
          ],
          [
            "tableRows",
            "table",
            2
          ]
        ],
        "solution": "<table><caption>Ventas</caption><thead><tr><th>Producto</th><th>Unidades</th></tr></thead><tbody><tr><td>Agenda</td><td>5</td></tr><tr><td>Regla</td><td>8</td></tr></tbody></table>",
        "hint": "Una fila tr contiene celdas th o td.",
        "vocabulary": "Caption, th, td, fila",
        "procedure": "Escribe un caption descriptivo. Define los encabezados de columna con th y los registros con td. Cada fila debe contener datos comparables en las mismas columnas. Indica unidades cuando los datos sean cuantitativos.",
        "mistake": "Mezclar encabezados y datos o usar tablas para el diseño general.",
        "evidence": "Tabla con título, encabezados y dos filas completas.",
        "theoryCheck": {
          "kind": "choice",
          "task": "¿Qué etiqueta identifica un encabezado de tabla?",
          "options": [
            "td",
            "caption",
            "th"
          ],
          "answer": 2,
          "hint": "th representa un encabezado."
        }
      },
      {
        "kind": "choice",
        "title": "Imágenes y texto alternativo",
        "concept": "Una imagen informativa debe tener un alt que comunique su contenido relevante; una decorativa puede usar alt vacío.",
        "example": "Un gráfico de ventas podría describirse con alt=\"Ventas de lunes a viernes; máximo el jueves\".",
        "task": "¿Cuál alternativa describe mejor un gráfico de 3 barras cuyo máximo es Agenda, 24 unidades?",
        "options": [
          "alt=\"imagen.jpg\"",
          "alt=\"Gráfico de ventas; Agenda tiene el máximo de 24 unidades\"",
          "alt=\"bonito\""
        ],
        "answer": 1,
        "hint": "Describe la información importante, no el nombre del archivo.",
        "vocabulary": "Texto alternativo, imagen informativa, imagen decorativa",
        "procedure": "El alt de una imagen informativa comunica su significado en el contexto; no repite el nombre de archivo. Para imágenes decorativas se puede usar alt vacío. Un gráfico complejo puede necesitar explicación textual adicional con valores y tendencias.",
        "mistake": "Escribir solo imagen o gráfico sin comunicar la información.",
        "evidence": "Alternativa textual que identifica la categoría máxima y su valor.",
        "theoryCheck": {
          "kind": "choice",
          "task": "Para una gráfica con máximo de 35 unidades en mayo, ¿cuál es el mejor texto alternativo?",
          "options": [
            "Ventas mensuales; mayo es el máximo con 35 unidades.",
            "grafica.png",
            "Una imagen bonita."
          ],
          "answer": 0,
          "hint": "Comunica el dato relevante."
        }
      }
    ]
  },
  {
    "id": 11,
    "title": "Proyecto final · sitio web",
    "goal": "Integrar contenidos, navegación y criterios de accesibilidad.",
    "summary": "Una página funcional combina estructura, enlaces, imágenes con descripciones alternativas y diseño adaptable. Antes de publicarla hay que verificar que los enlaces dirijan a destinos válidos, que los títulos tengan una jerarquía lógica y que los contenidos sean legibles.",
    "figure": "webproject",
    "project": "Publica un sitio web educativo con una tabla o gráfico de datos.",
    "items": [
      {
        "kind": "code",
        "title": "Arquitectura del sitio",
        "concept": "Planifica una estructura con título, menú y contenido. Cada sección responde a una necesidad del público.",
        "example": "Una empresa escolar puede tener catálogo y resultados como secciones.",
        "task": "Construye una página de empresa con h1, nav con enlaces a catálogo y resultados, y dos secciones con h2.",
        "starter": "<header></header>\n<nav></nav>\n<main></main>",
        "checks": [
          [
            "count",
            "header h1",
            1
          ],
          [
            "text",
            "header h1"
          ],
          [
            "count",
            "nav a[href='#catalogo']",
            1
          ],
          [
            "count",
            "nav a[href='#resultados']",
            1
          ],
          [
            "text",
            "section#catalogo h2"
          ],
          [
            "text",
            "section#resultados h2"
          ]
        ],
        "solution": "<header><h1>Papelería escolar</h1></header><nav><a href=\"#catalogo\">Catálogo</a><a href=\"#resultados\">Resultados</a></nav><main><section id=\"catalogo\"><h2>Catálogo</h2></section><section id=\"resultados\"><h2>Resultados</h2></section></main>",
        "hint": "Los nombres de los ids deben coincidir con los enlaces.",
        "vocabulary": "Público, objetivo, arquitectura, sección",
        "procedure": "Define quién usará el sitio y qué información necesita. Crea un título, un menú corto y secciones con encabezados. Mantén una estructura coherente antes de incorporar estilos.",
        "mistake": "Añadir efectos visuales antes de asegurar navegación y contenido.",
        "evidence": "Estructura de sitio empresarial con catálogo y resultados.",
        "theoryCheck": {
          "kind": "choice",
          "task": "¿Qué organización favorece la navegación de un catálogo?",
          "options": [
            "Un único párrafo con toda la información",
            "Título, menú y secciones con destinos únicos",
            "Imágenes sin encabezados"
          ],
          "answer": 1,
          "hint": "Organiza según objetivo y audiencia."
        }
      },
      {
        "kind": "code",
        "title": "Publicación de datos",
        "concept": "Una tabla con título, unidades y fuente permite revisar resultados. Una conclusión debe basarse en los datos.",
        "example": "Producto A: 18 unidades, B: 26; B supera a A por 8.",
        "task": "Presenta una tabla con dos productos y una conclusión en p id=conclusion. Incluye caption y encabezados.",
        "starter": "<main>\n<table></table>\n<p id=\"conclusion\"></p>\n</main>",
        "checks": [
          [
            "text",
            "table caption"
          ],
          [
            "min",
            "table th",
            2
          ],
          [
            "tableRows",
            "table",
            2
          ],
          [
            "text",
            "#conclusion"
          ]
        ],
        "solution": "<main><table><caption>Ventas (unidades)</caption><tr><th>Producto</th><th>Unidades</th></tr><tr><td>A</td><td>18</td></tr><tr><td>B</td><td>26</td></tr></table><p id=\"conclusion\">B supera a A en 8 unidades.</p></main>",
        "hint": "La revisión automática comprueba estructura; el docente verifica la conclusión numérica.",
        "vocabulary": "Fuente, unidad, evidencia, conclusión",
        "procedure": "Organiza las ventas en una tabla con encabezados y unidades. Comprueba cada registro, compara valores y redacta una conclusión que indique la magnitud de la diferencia. Identifica la fuente de datos de la empresa; no inventes cifras.",
        "mistake": "Afirmar que un producto es mejor sin una métrica definida.",
        "evidence": "Tabla de datos y conclusión cuantitativa para revisión docente.",
        "theoryCheck": {
          "kind": "choice",
          "task": "A vendió 14 unidades y B vendió 23. ¿Qué conclusión está respaldada?",
          "options": [
            "A vendió más",
            "B tuvo más utilidad",
            "B vendió 9 unidades más"
          ],
          "answer": 2,
          "hint": "Solo dispones de unidades, no de costos."
        }
      },
      {
        "kind": "code",
        "title": "Integración y estilo",
        "concept": "La estructura semántica se combina con reglas de presentación. Una navegación funcional es más importante que un efecto visual.",
        "example": "Un main fluido y enlaces internos permiten leer contenidos en pantallas diferentes.",
        "task": "Crea h1, nav con enlace #evidencia, sección evidencia con h2 y main con width:100% y box-sizing:border-box.",
        "starter": "<style></style>\n<header></header>\n<nav></nav>\n<main></main>",
        "checks": [
          [
            "text",
            "header h1"
          ],
          [
            "count",
            "nav a[href='#evidencia']",
            1
          ],
          [
            "text",
            "main section#evidencia h2"
          ],
          [
            "css",
            "main",
            "width",
            "100%"
          ],
          [
            "css",
            "main",
            "box-sizing",
            "border-box"
          ]
        ],
        "solution": "<style>main{width:100%;box-sizing:border-box}</style><header><h1>Proyecto</h1></header><nav><a href=\"#evidencia\">Evidencia</a></nav><main><section id=\"evidencia\"><h2>Resultados</h2></section></main>",
        "hint": "Comprueba estructura y CSS; exporta y prueba en un navegador real.",
        "vocabulary": "Integración, CSS, responsividad, prueba",
        "procedure": "Une las secciones y enlaces ya comprobados. Define un contenedor fluido y revisa la jerarquía de títulos. Prueba el sitio en una pantalla pequeña y una grande. Revisa contraste, navegación y autorización de recursos antes de publicar.",
        "mistake": "Confundir una vista previa con un sitio publicado y validado.",
        "evidence": "Fragmento integrado y una prueba documentada en navegador.",
        "theoryCheck": {
          "kind": "choice",
          "task": "¿Qué debes probar antes de publicar un sitio responsive?",
          "options": [
            "Menú, enlaces y contenido en pantallas pequeñas y grandes",
            "Solo el color del título",
            "Solo una captura de escritorio"
          ],
          "answer": 0,
          "hint": "Comprueba navegación y diseño adaptable."
        }
      }
    ]
  },
  {
    "id": 12,
    "title": "Validación de un proyecto",
    "goal": "Verificar productos digitales mediante pruebas reproducibles.",
    "summary": "La calidad requiere revisar exactitud de resultados, legibilidad, navegación, consistencia y criterios de entrega. Una prueba debe tener una acción, un resultado esperado y una observación real. La retroalimentación documentada permite iterar sobre el producto.",
    "figure": "validation",
    "project": "Prueba tu sitio en dos tamaños de pantalla.",
    "items": [
      {
        "kind": "sheet",
        "title": "Prueba reproducible de cálculo",
        "concept": "Una prueba compara un resultado observado con uno esperado bajo entradas conocidas. Verificar referencias evita aprobar un valor fijo.",
        "example": "Con B2=5 y B3=3, una suma debe dar 8; al cambiar B2 a 9, debe dar 12.",
        "task": "Repara B4 para que sume B2+B3. El validador comprueba la fórmula y el resultado.",
        "seed": {
          "A2": "Entrada 1",
          "B2": "13",
          "A3": "Entrada 2",
          "B3": "9",
          "A4": "Resultado",
          "B4": "=B2-B3"
        },
        "targets": {
          "B4": {
            "formula": "=B2+B3",
            "value": 22
          }
        },
        "hint": "Compara la especificación con el operador usado.",
        "vocabulary": "Caso de prueba, entrada, esperado, observado",
        "procedure": "Especifica datos conocidos y calcula manualmente el resultado esperado. Ejecuta la fórmula y compara. Si difiere, identifica la causa, corrige y vuelve a probar. Repite con otras entradas para evitar que un resultado fijo parezca correcto.",
        "mistake": "Modificar el resultado en lugar de corregir la fórmula.",
        "evidence": "Caso de cálculo corregido con resultado comprobable.",
        "theoryCheck": {
          "kind": "choice",
          "task": "Con A2=8 y A3=4, ¿cuál es el resultado esperado de =A2+A3?",
          "options": [
            "4",
            "12",
            "32"
          ],
          "answer": 1,
          "hint": "Calcula el resultado antes de ejecutar."
        }
      },
      {
        "kind": "code",
        "title": "Prueba de navegación",
        "concept": "Un enlace interno falla si su id de destino no existe. Una prueba puede detectar este defecto verificando el árbol HTML.",
        "example": "Si href=\"#datos\" y existe id=\"tabla\", la navegación no tiene el destino esperado.",
        "task": "Corrige el href y conserva el destino #datos; agrega una descripción al enlace.",
        "starter": "<nav><a href=\"#inexistente\">Ver datos</a></nav>\n<section id=\"datos\"><h2>Datos</h2></section>",
        "checks": [
          [
            "count",
            "nav a[href='#datos']",
            1
          ],
          [
            "text",
            "nav a[href='#datos']"
          ],
          [
            "count",
            "#datos",
            1
          ],
          [
            "links",
            "nav"
          ]
        ],
        "solution": "<nav><a href=\"#datos\">Consultar datos</a></nav><section id=\"datos\"><h2>Datos</h2></section>",
        "hint": "El selector del destino y el fragmento deben coincidir.",
        "vocabulary": "Enlace roto, destino, regresión",
        "procedure": "Inspecciona el href y busca el id correspondiente. Corrige el fragmento, verifica que el destino sea único y prueba el enlace de nuevo. Revisa los demás enlaces para detectar efectos no deseados.",
        "mistake": "Eliminar un enlace roto sin comprobar que la navegación siga siendo útil.",
        "evidence": "Enlace funcional con destino válido.",
        "theoryCheck": {
          "kind": "choice",
          "task": "Un enlace #inicio apunta a una sección id=\"home\". ¿Qué corrección hace funcional el enlace?",
          "options": [
            "Quitar el texto del enlace",
            "Cambiar el color del enlace",
            "Cambiar href a #home"
          ],
          "answer": 2,
          "hint": "El fragmento debe coincidir con el id."
        }
      },
      {
        "kind": "choice",
        "title": "Matriz de pruebas y entrega",
        "concept": "Una prueba documenta acción, resultado esperado, resultado observado y estado. Una comprobación manual complementa las automatizadas.",
        "example": "Acción: abrir enlace. Esperado: ir a catálogo. Observado: no se desplaza. Estado: falla.",
        "task": "¿Qué evidencia permite reproducir un defecto de diseño móvil?",
        "options": [
          "Una captura sin explicación",
          "Ancho de pantalla, pasos, resultado esperado y observado",
          "Una nota que dice funciona"
        ],
        "answer": 1,
        "hint": "Identifica las condiciones y el resultado, no solo la apariencia.",
        "vocabulary": "Matriz de pruebas, reproducibilidad, aceptación",
        "procedure": "Registra la versión del producto y el ancho de pantalla. Especifica pasos, resultado esperado, observado y estado. Adjunta evidencia cuando sea útil y registra el resultado después de corregir. Prueba funciones y diseño por separado.",
        "mistake": "Anotar solo aprobado sin describir las condiciones de prueba.",
        "evidence": "Caso reproducible con pasos y resultado observado.",
        "theoryCheck": {
          "kind": "choice",
          "task": "¿Qué debe contener un caso de prueba reproducible?",
          "options": [
            "Pasos, entradas, esperado, observado y estado",
            "Solo la palabra aprobado",
            "Solo la captura sin contexto"
          ],
          "answer": 0,
          "hint": "Documenta las condiciones y resultados."
        }
      }
    ]
  }
];
