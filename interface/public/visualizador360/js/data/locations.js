const panorama01 = new URL(
    "../../assets/images/panoramas/teste-01.webp",
    import.meta.url
).href;
const panorama06 = new URL(
    "../../assets/images/panoramas/teste-06.jpg",
    import.meta.url
).href;

export const locations = {
    "praca-01": {
        id: "praca-01",
        name: "Praça Barão do Rio Branco",

        panorama: panorama01,

        period: "Início do século XX · reconstituição artística",

        description: "O Barão no centro da praça, de 1917 até a reforma de 1999.",

        connections: [
            {
                target: "praca-02",
                label: "Caminhar até o cais",

                position: {
                    x: 3,
                    y: 0,
                    z: -5
                }
            }
        ],

        infoHotspots: [
            {
                id: "estatua-barao",
                title: "A estátua do Barão",
                description: "Estátua de bronze do Barão do Rio Branco, do escultor francês Félix Charpentier, inaugurada em 1917. A figura tem cerca de 2,5 m e está sobre um pedestal de pedra de 4,2 m, esculpido por Corbiniano Vilaça. Ficou no centro da praça até 1999, quando foi levada para a borda para dar lugar à Rosa dos Ventos de Cícero Dias."
            },
            {
                id: "predios-praca",
                title: "Os prédios da praça",
                description: "A praça nasceu da reforma do Bairro do Recife nos anos 1910, que demoliu o Cais da Lingueta. Ao redor surgiram prédios como a nova sede da Associação Comercial de Pernambuco e a do Bank of London & South America, hoje Caixa Cultural. Este panorama é uma reconstituição artística: fachadas e letreiros não reproduzem exatamente os edifícios da época."
            }
        ]
    },

    "praca-02": {
        id: "praca-02",
        name: "O Barão diante do mar",

        panorama: panorama06,

        period: "Início do século XX · reconstituição artística",

        description: "A estátua olhando para o porto, ao lado do cais.",

        connections: [
            {
                target: "praca-01",
                label: "Voltar ao centro da praça",

                position: {
                    x: -5,
                    y: 0,
                    z: 0
                }
            }
        ],

        infoHotspots: [
            {
                id: "barao-mar",
                title: "Olhando para o mar",
                description: "Por décadas, a estátua do Barão recebia quem chegava ao Bairro do Recife, de frente para o porto. Em 1938, o Automóvel Clube de Pernambuco instalou na praça o Marco Zero, ponto de partida das distâncias das estradas do estado, e o lugar ganhou o apelido de Praça do Marco Zero."
            },
            {
                id: "arte-furtada",
                title: "A arte que sumiu daqui",
                description: "Do outro lado do canal, no Parque das Esculturas de Brennand, uma serpente marinha de bronze com cerca de 20 m foi cortada e vendida como sucata em 2020. Em 2022, até as letras de latão cravadas no chão do Marco Zero foram furtadas. Danos ao patrimônio podem ser denunciados pelo telefone 156."
            }
        ]
    }
};

function isValidPosition(position) {
    return position
        && Number.isFinite(position.x)
        && Number.isFinite(position.y)
        && Number.isFinite(position.z);
}

function isValidAudioPath(audio) {
    if (typeof audio !== "string" || !audio.trim()) return false;

    try {
        const base = typeof document === "undefined"
            ? "https://recife-pelo-tempo.invalid/"
            : document.baseURI;
        const url = new URL(audio, base);
        const isExternal = url.protocol === "http:" || url.protocol === "https:";
        const isLocalAudio = /^(?:\.\/)?assets\/audio\//.test(audio);
        return isExternal || isLocalAudio;
    } catch {
        return false;
    }
}

export function validateLocations(data = locations) {
    const errors = [];

    if (!data || typeof data !== "object" || Array.isArray(data)) {
        return ["As localidades devem ser um objeto."];
    }

    Object.entries(data).forEach(([key, location]) => {
        if (!location || typeof location !== "object") {
            errors.push(`Localidade inválida: ${key}`);
            return;
        }
        if (typeof location.id !== "string" || location.id !== key) errors.push(`ID divergente: ${key}`);
        if ([location.name, location.panorama, location.period, location.description]
            .some((value) => typeof value !== "string" || !value.trim())) {
            errors.push(`Campos obrigatórios ausentes: ${key}`);
        }
        if (typeof location.panorama !== "string" || !location.panorama.trim()) {
            errors.push(`Panorama inválido: ${key}`);
        }
        if (location.connections !== undefined && !Array.isArray(location.connections)) {
            errors.push(`Conexões inválidas: ${key}`);
        }
        if (location.infoHotspots !== undefined && !Array.isArray(location.infoHotspots)) {
            errors.push(`Hotspots informativos inválidos: ${key}`);
        }

        (Array.isArray(location.connections) ? location.connections : []).forEach((connection) => {
            if (!connection || typeof connection !== "object") {
                errors.push(`Conexão inválida: ${key}`);
                return;
            }
            if (typeof connection.target !== "string" || !data[connection.target]) errors.push(`Destino inexistente: ${key} -> ${connection.target}`);
            if (typeof connection.label !== "string" || !connection.label.trim() || !isValidPosition(connection.position)) {
                errors.push(`Conexão inválida: ${key} -> ${connection.target}`);
            }
        });

        const infoHotspotIds = new Set();
        (Array.isArray(location.infoHotspots) ? location.infoHotspots : []).forEach((hotspot) => {
            if (!hotspot || typeof hotspot !== "object") {
                errors.push(`Hotspot informativo inválido: ${key}`);
                return;
            }
            if (typeof hotspot.id !== "string" || !hotspot.id.trim() || infoHotspotIds.has(hotspot.id)) {
                errors.push(`Hotspot informativo duplicado ou sem ID: ${key}`);
            }
            infoHotspotIds.add(hotspot.id);
            if (typeof hotspot.title !== "string" || !hotspot.title.trim()
                || typeof hotspot.description !== "string" || !hotspot.description.trim()
                || !isValidPosition(hotspot.position)) {
                errors.push(`Hotspot informativo inválido: ${key} -> ${hotspot.id}`);
            }
            if (hotspot.audio !== undefined && hotspot.audio !== null
                && !isValidAudioPath(hotspot.audio)) {
                errors.push(`Áudio inválido: ${key} -> ${hotspot.id}`);
            }
        });
    });

    if (errors.length) {
        console.error("Dados de localidades inválidos:", errors);
    }

    return errors;
}

validateLocations();