import type { Lesson, ContentBlock, Exercise, Quiz } from "@/types";

export const lesson03Content: ContentBlock[] = [
  {
    id: "block-0-3-1",
    type: "TEXT",
    order: 1,
    content: {
      es: {
        title: "Introducción",
        text: `Cada vez que abres una aplicación, el sistema operativo crea un proceso. Entender cómo funcionan los procesos y cómo se gestiona la memoria es fundamental para administrar sistemas Linux.

En esta lección aprenderás:
- Qué es un proceso y cómo se crea
- Cómo el sistema operativo gestiona la memoria
- La diferencia entre memoria virtual y swap
- Por qué un sistema puede volverse lento`,
      },
      en: {
        title: "Introduction",
        text: `Every time you open an application, the operating system creates a process. Understanding how processes work and how memory is managed is fundamental for administering Linux systems.

In this lesson you will learn:
- What a process is and how it's created
- How the operating system manages memory
- The difference between virtual memory and swap
- Why a system can become slow`,
      },
    },
  },
  {
    id: "block-0-3-2",
    type: "KEY_CONCEPT",
    order: 2,
    content: {
      es: {
        title: "¿Qué es un Proceso?",
        text: `Un **proceso** es un programa en ejecución. Cuando haces doble clic en un programa, el sistema:

1. Lee el programa del disco
2. Crea un espacio de memoria virtual y trae a la RAM las partes que va a ejecutar
3. Le asigna un identificador único (PID)
4. Comienza a ejecutar las instrucciones

Un programa puede generar múltiples procesos, y un proceso puede tener múltiples hilos (threads).`,
      },
      en: {
        title: "What is a Process?",
        text: `A **process** is a running program. When you double-click a program, the system:

1. Reads the program from disk
2. Creates a virtual memory space and brings into RAM the parts it will run
3. Assigns a unique identifier (PID)
4. Starts executing instructions

A program can generate multiple processes, and a process can have multiple threads.`,
      },
    },
  },
  {
    id: "block-0-3-3",
    type: "DIAGRAM",
    order: 3,
    content: {
      es: {
        title: "Ciclo de Vida de un Proceso",
        diagramData: {
          type: "flowchart",
          nodes: [
            { id: "new", label: "Nuevo", description: "Proceso creado" },
            { id: "ready", label: "Listo", description: "Esperando CPU" },
            { id: "running", label: "Ejecutando", description: "Usando la CPU" },
            { id: "waiting", label: "Esperando", description: "Esperando I/O" },
            { id: "terminated", label: "Terminado", description: "Proceso finalizado" },
          ],
          connections: [
            { from: "new", to: "ready" },
            { from: "ready", to: "running" },
            { from: "running", to: "waiting" },
            { from: "waiting", to: "ready" },
            { from: "running", to: "terminated" },
          ],
        },
      },
      en: {
        title: "Process Life Cycle",
        diagramData: {
          type: "flowchart",
          nodes: [
            { id: "new", label: "New", description: "Process created" },
            { id: "ready", label: "Ready", description: "Waiting for CPU" },
            { id: "running", label: "Running", description: "Using the CPU" },
            { id: "waiting", label: "Waiting", description: "Waiting for I/O" },
            { id: "terminated", label: "Terminated", description: "Process finished" },
          ],
          connections: [
            { from: "new", to: "ready" },
            { from: "ready", to: "running" },
            { from: "running", to: "waiting" },
            { from: "waiting", to: "ready" },
            { from: "running", to: "terminated" },
          ],
        },
      },
    },
  },
  {
    id: "block-0-3-4",
    type: "TEXT",
    order: 4,
    content: {
      es: {
        title: "El Scheduler (Planificador)",
        text: `Cada CPU lógico ejecuta un hilo a la vez. El **scheduler** es la parte del kernel que decide cuál.

**Cómo funciona:**
- Reparte el tiempo en turnos muy cortos (time slices)
- Alterna tan rápido que parece que todo corre junto
- Si el chip tiene varios núcleos, varios hilos corren de verdad al mismo tiempo
- Prioriza según la importancia del proceso

Esto se llama **multitarea** y es lo que permite tener varios programas abiertos.`,
      },
      en: {
        title: "The Scheduler",
        text: `Each logical CPU runs one thread at a time. The **scheduler** is the part of the kernel that decides which one.

**How it works:**
- It splits time into very short turns (time slices)
- It switches so fast that everything seems to run together
- If the chip has several cores, several threads really run at the same time
- It prioritizes according to the process's importance

This is called **multitasking** and is what allows several programs to stay open.`,
      },
    },
  },
  {
    id: "block-0-3-5",
    type: "KEY_CONCEPT",
    order: 5,
    content: {
      es: {
        title: "Gestión de Memoria",
        text: `Cada proceso necesita memoria para:
- Su código ejecutable
- Sus datos (variables, estructuras)
- La pila (stack) para llamadas a funciones
- El heap para memoria dinámica

El sistema operativo asigna memoria a cada proceso y **los aísla** para que no puedan acceder a la memoria de otros procesos.`,
      },
      en: {
        title: "Memory Management",
        text: `Each process needs memory for:
- Its executable code
- Its data (variables, structures)
- The stack for function calls
- The heap for dynamic memory

The operating system assigns memory to each process and **isolates them** so they cannot access other processes' memory.`,
      },
    },
  },
  {
    id: "block-0-3-6",
    type: "TEXT",
    order: 6,
    content: {
      es: {
        title: "Memoria Virtual",
        text: `**Memoria virtual** y **swap** no son lo mismo.

Cada proceso ve su propia memoria virtual: direcciones que el kernel traduce a RAM real. Por eso un proceso no lee la memoria de otro. Esto existe aunque sobre RAM.

El **swap** es espacio en disco por si la RAM se llena:

1. El sistema reserva ese espacio (una partición o un archivo)
2. Mueve al disco páginas poco usadas
3. Si hacen falta, las trae de vuelta a la RAM

El disco es mucho más lento que la RAM. Si el equipo pasa el tiempo en ese ir y venir (thrashing), se siente trabado.`,
      },
      en: {
        title: "Virtual Memory",
        text: `**Virtual memory** and **swap** are not the same thing.

Each process sees its own virtual memory: addresses the kernel translates to real RAM. That is why one process cannot read another's memory. This exists even when there is plenty of RAM.

**Swap** is disk space for when RAM fills up:

1. The system reserves that space (a partition or a file)
2. It moves rarely used pages to disk
3. If they are needed, it brings them back to RAM

Disk is much slower than RAM. If the machine spends its time going back and forth (thrashing), it feels stuck.`,
      },
    },
  },
  {
    id: "block-0-3-7",
    type: "WARNING",
    order: 7,
    content: {
      es: {
        title: "Cuidado con la memoria",
        text: `Cuando un sistema:
- Está constantemente usando swap (thrashing)
- Los procesos se vuelven lentos
- El disco tiene actividad constante

**Posibles causas:**
- Muy poca RAM para las aplicaciones abiertas
- Un proceso tiene una fuga de memoria (memory leak)
- Demasiados procesos ejecutándose

En Linux, \`free -h\` muestra la RAM y el swap. \`top\` muestra qué proceso gasta más.`,
      },
      en: {
        title: "Memory Warning",
        text: `When a system:
- Is constantly using swap (thrashing)
- Processes become slow
- Disk has constant activity

**Possible causes:**
- Too little RAM for open applications
- A process has a memory leak
- Too many processes running

On Linux, \`free -h\` shows RAM and swap. \`top\` shows which process uses the most.`,
      },
    },
  },
  {
    id: "block-0-3-8",
    type: "TEXT",
    order: 8,
    content: {
      es: {
        title: "Resumen",
        text: `En esta lección aprendiste:

✅ Un **proceso** es un programa en ejecución con su propio espacio de memoria

✅ El **scheduler** decide qué proceso usa la CPU en cada momento

✅ Cada proceso pasa por estados: nuevo, listo, ejecutando, esperando, terminado

✅ La **memoria virtual** aísla a cada proceso. El **swap** usa el disco solo cuando falta RAM

✅ Un sistema lento puede indicar problemas de memoria`,
      },
      en: {
        title: "Summary",
        text: `In this lesson you learned:

✅ A **process** is a running program with its own memory space

✅ The **scheduler** decides which process uses the CPU at any given moment

✅ Each process goes through states: new, ready, running, waiting, terminated

✅ **Virtual memory** isolates each process. **Swap** uses disk only when RAM runs out

✅ A slow system may indicate memory problems`,
      },
    },
  },
];

export const lesson03Exercises: Exercise[] = [
  {
    id: "ex-0-3-1",
    lessonId: "lesson-0-3",
    slug: "process-definition",
    type: "MULTIPLE_CHOICE",
    question: {
      es: "¿Qué es un proceso?",
      en: "What is a process?",
    },
    options: {
      es: [
        "Un archivo guardado en el disco",
        "Un programa en ejecución",
        "Un tipo de memoria RAM",
        "Una conexión de red",
      ],
      en: [
        "A file saved on disk",
        "A running program",
        "A type of RAM memory",
        "A network connection",
      ],
    },
    correctAnswer: "1",
    explanation: {
      es: "Un proceso es una instancia de un programa que está siendo ejecutada por el sistema.",
      en: "A process is an instance of a program being executed by the system.",
    },
    hints: {
      es: ["Un programa en el disco es solo código; necesita ejecutarse para ser un proceso"],
      en: ["A program on disk is just code; it needs to run to become a process"],
    },
    order: 1,
  },
  {
    id: "ex-0-3-2",
    lessonId: "lesson-0-3",
    slug: "scheduler-function",
    type: "TRUE_FALSE",
    question: {
      es: "El scheduler permite que múltiples procesos parezcan ejecutarse simultáneamente.",
      en: "The scheduler allows multiple processes to appear to run simultaneously.",
    },
    correctAnswer: "true",
    explanation: {
      es: "El scheduler alterna entre procesos tan rápido que parece que todos corren al mismo tiempo.",
      en: "The scheduler alternates between processes so fast it seems they all run at the same time.",
    },
    hints: {
      es: ["Piensa en cómo puedes tener varios programas abiertos a la vez"],
      en: ["Think about how you can have several programs open at once"],
    },
    order: 2,
  },
  {
    id: "ex-0-3-3",
    lessonId: "lesson-0-3",
    slug: "virtual-memory",
    type: "MULTIPLE_CHOICE",
    question: {
      es: "¿Por qué un computador se vuelve lento cuando usa mucho swap?",
      en: "Why does a computer become slow when it uses a lot of swap?",
    },
    options: {
      es: [
        "Porque la CPU se apaga",
        "Porque el disco es mucho más lento que la RAM",
        "Porque la pantalla se congela",
        "Porque el internet se desconecta",
      ],
      en: [
        "Because the CPU turns off",
        "Because disk is much slower than RAM",
        "Because the screen freezes",
        "Because the internet disconnects",
      ],
    },
    correctAnswer: "1",
    explanation: {
      es: "El swap está en el disco, y el disco es mucho más lento que la RAM.",
      en: "Swap lives on disk, and disk is much slower than RAM.",
    },
    hints: {
      es: ["Compara la velocidad de un SSD con la RAM"],
      en: ["Compare the speed of an SSD with RAM"],
    },
    order: 3,
  },
];

export const lesson03Quiz: Quiz = {
  id: "quiz-0-3",
  lessonId: "lesson-0-3",
  questions: [
    {
      id: "quiz-0-3-1",
      type: "MULTIPLE_CHOICE",
      question: {
        es: "¿Qué identificador único recibe cada proceso cuando se crea?",
        en: "What unique identifier does each process receive when created?",
      },
      options: {
        es: ["UUID", "PID", "MAC", "IP"],
        en: ["UUID", "PID", "MAC", "IP"],
      },
      correctAnswer: "1",
      explanation: {
        es: "PID (Process ID) es el identificador único de cada proceso en el sistema.",
        en: "PID (Process ID) is the unique identifier of each process in the system.",
      },
      points: 5,
    },
    {
      id: "quiz-0-3-2",
      type: "TRUE_FALSE",
      question: {
        es: "Los procesos pueden acceder libremente a la memoria de otros procesos.",
        en: "Processes can freely access other processes' memory.",
      },
      correctAnswer: "false",
      explanation: {
        es: "El sistema operativo aísla la memoria de cada proceso por seguridad y estabilidad.",
        en: "The operating system isolates each process's memory for security and stability.",
      },
      points: 5,
    },
  ],
  passingScore: 70,
};

export const lesson03: Lesson = {
  id: "lesson-0-3",
  moduleId: "level-0",
  slug: "processes-and-memory",
  title: {
    es: "Procesos y Memoria",
    en: "Processes and Memory",
  },
  description: {
    es: "Descubre cómo el sistema operativo gestiona los programas en ejecución y la memoria del sistema.",
    en: "Discover how the operating system manages running programs and system memory.",
  },
  order: 3,
  duration: 20,
  contentBlocks: lesson03Content,
  exercises: lesson03Exercises,
  quiz: lesson03Quiz,
};
