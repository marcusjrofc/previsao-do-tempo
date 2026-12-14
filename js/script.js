// busca
const cidade_input = document.getElementById('cidade-input');
const buscar = document.getElementById('buscar-btn');
// card Clima atual
const cidadeEl = document.getElementById('cidade');
const temperatura = document.getElementById('temperatura');
const desc = document.getElementById('descricao');
// card Detalhes
const umidade = document.getElementById('umidade');
const vento = document.getElementById('vento');
const sensacao = document.getElementById('sensacao');
// card Previsão
const previsao = document.getElementById('previsao');

// Geocoding API (descobrir onde fica a cidade)
async function buscaCidade(cidade) {
    const Geocoding_url = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(cidade)}&count=1&language=pt&format=json`
    const resposta = await fetch(Geocoding_url);
    const dados = await resposta.json();

    if (!dados.results) {
        console.error("Cidade não encontrada");
        return;
    }
    return dados.results[0];
}

// Forecast API (pegar o clima)
async function buscarClima(lat, lon) {
    const Forecast_url = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,relative_humidity_2m,apparent_temperature,weather_code,wind_speed_10m&daily=weather_code,temperature_2m_max,temperature_2m_min&timezone=auto&forecast_days=6`;
    const resposta = await fetch(Forecast_url);
    const dados = await resposta.json();

    return dados;
}

buscar.addEventListener('click', async () => {
    const nomeCidade = cidade_input.value;
    if (!nomeCidade) return;
    const local = await buscaCidade(nomeCidade);
    if (!local) return;
    const clima = await buscarClima(local.latitude, local.longitude);
    console.log(clima);

    const estado = siglaEstado(local.admin1) || local.country_code;
    cidadeEl.textContent = `${local.name}, ${estado}`;
    temperatura.textContent = `${Math.round(clima.current.temperature_2m)}°C`;
    umidade.textContent = `${Math.round(clima.current.relative_humidity_2m)}%`;
    vento.textContent = `${Math.round(clima.current.wind_speed_10m)} km/h`;
    sensacao.textContent = `${Math.round(clima.current.apparent_temperature)}°C`;
    desc.textContent = traduzirClima(clima.current.weather_code);

    previsao.innerHTML = '';
    for (let i = 0; i <= 5; i++) {
        const data = new Date(clima.daily.time[i] + 'T00:00:00');
        const diaSemana = data.toLocaleDateString('pt-BR', { weekday: 'short' });
        const max = Math.round(clima.daily.temperature_2m_max[i]);
        const min = Math.round(clima.daily.temperature_2m_min[i]);
        const descricao = traduzirClima(clima.daily.weather_code[i]);

        previsao.innerHTML += `
        <div class="col">
                <div class="p-3 bg-white shadow-sm rounded text-center h-100">
                    <div class="fw-semibold text-capitalize mb-1">${diaSemana.replace('.', '')}</div>
                    <div class="small text-muted mb-2">${descricao}</div>
                    <div>
                        <span class="fw-bold">${max}°</span>
                        <span class="text-muted ms-1">${min}°</span>
                    </div>
                </div>
            </div>
        `;
    }

});

function traduzirClima(codigo) {
    const codigos = {
        0: 'Céu limpo',
        1: 'Predominantemente limpo',
        2: 'Parcialmente nublado',
        3: 'Nublado',
        45: 'Neblina',
        48: 'Neblina com geada',
        51: 'Garoa leve',
        53: 'Garoa moderada',
        55: 'Garoa forte',
        61: 'Chuva leve',
        63: 'Chuva moderada',
        65: 'Chuva forte',
        80: 'Pancadas de chuva leves',
        81: 'Pancadas de chuva moderadas',
        82: 'Pancadas de chuva fortes',
        95: 'Tempestade',
        96: 'Tempestade com granizo leve',
        99: 'Tempestade com granizo forte'
    }
    return codigos[codigo] || 'Clima indefinido';
}

function siglaEstado(estado) {
    const siglas = {
        'Acre': 'AC',
        'Alagoas': 'AL',
        'Amapá': 'AP',
        'Amazonas': 'AM',
        'Bahia': 'BA',
        'Ceará': 'CE',
        'Distrito Federal': 'DF',
        'Espírito Santo': 'ES',
        'Goiás': 'GO',
        'Maranhão': 'MA',
        'Mato Grosso': 'MT',
        'Mato Grosso do Sul': 'MS',
        'Minas Gerais': 'MG',
        'Pará': 'PA',
        'Paraíba': 'PB',
        'Paraná': 'PR',
        'Pernambuco': 'PE',
        'Piauí': 'PI',
        'Rio de Janeiro': 'RJ',
        'Rio Grande do Norte': 'RN',
        'Rio Grande do Sul': 'RS',
        'Rondônia': 'RO',
        'Roraima': 'RR',
        'Santa Catarina': 'SC',
        'São Paulo': 'SP',
        'Sergipe': 'SE',
        'Tocantins': 'TO'
    };
    return siglas[estado] || estado;
}