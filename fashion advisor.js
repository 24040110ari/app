import React, { useState } from 'react';
import { Camera, Shirt, Palette, User, ChevronRight, Info, Star } from 'lucide-react';

const FashionAdvisor = () => {
  const [step, setStep] = useState(1);
  const [bodyType, setBodyType] = useState('');
  const [skinTone, setSkinTone] = useState('');
  const [results, setResults] = useState(null);

  const bodyTypes = {
    triangulo: {
      name: 'Triángulo (Pera)',
      description: 'Hombros más estrechos que caderas',
      clothing: [
        'Blusas con detalles en hombros (volantes, hombreras)',
        'Escotes amplios (barco, cuadrado)',
        'Chaquetas estructuradas',
        'Pantalones de corte recto o bootcut',
        'Faldas A-line',
        'Evitar: pantalones muy ajustados o con bolsillos grandes'
      ],
      styles: ['Blazers con hombros marcados', 'Tops con estampados arriba', 'Pantalones oscuros']
    },
    triangulo_invertido: {
      name: 'Triángulo Invertido',
      description: 'Hombros más anchos que caderas',
      clothing: [
        'Pantalones con volumen (palazzo, acampanados)',
        'Faldas con vuelo',
        'Tops simples y escotes en V',
        'Pantalones con detalles y estampados',
        'Vestidos con falda amplia',
        'Evitar: hombreras y detalles en hombros'
      ],
      styles: ['Pantalones de colores claros', 'Faldas midi amplias', 'Tops sin mangas']
    },
    rectangulo: {
      name: 'Rectángulo (Atlético)',
      description: 'Hombros y caderas alineados',
      clothing: [
        'Cinturones para marcar cintura',
        'Vestidos con cinturón',
        'Peplum tops',
        'Faldas lápiz',
        'Pantalones de tiro alto',
        'Capas y superposiciones'
      ],
      styles: ['Vestidos wrap', 'Crop tops con faldas altas', 'Chaquetas entalladas']
    },
    reloj_arena: {
      name: 'Reloj de Arena',
      description: 'Hombros y caderas balanceados, cintura definida',
      clothing: [
        'Ropa entallada que resalte la cintura',
        'Vestidos wrap',
        'Cinturones',
        'Faldas lápiz',
        'Jeans de tiro alto',
        'Evitar: ropa muy holgada que oculte la silueta'
      ],
      styles: ['Vestidos bodycon', 'Blusas ceñidas', 'Pantalones high-waist']
    },
    ovalo: {
      name: 'Óvalo (Manzana)',
      description: 'Peso centrado en el torso',
      clothing: [
        'Escotes en V profundos',
        'Vestidos imperio',
        'Blusas fluidas',
        'Pantalones rectos',
        'Capas largas',
        'Evitar: cinturones muy ajustados, ropa muy ceñida en torso'
      ],
      styles: ['Túnicas largas', 'Abrigos largos', 'Faldas A-line']
    }
  };

  const skinTones = {
    frio: {
      name: 'Tono Frío',
      description: 'Venas azuladas, piel rosada o rojiza',
      colors: [
        'Azul royal, navy, turquesa',
        'Rosa fucsia, magenta',
        'Morado, lavanda',
        'Verde esmeralda',
        'Plateado',
        'Negro, gris carbón'
      ],
      avoid: ['Naranjas, amarillos cálidos, dorados']
    },
    calido: {
      name: 'Tono Cálido',
      description: 'Venas verdosas, piel con tono dorado',
      colors: [
        'Naranja, terracota',
        'Amarillo mostaza, dorado',
        'Rojo tomate, coral',
        'Verde oliva, militar',
        'Marrón, camel',
        'Crema, beige'
      ],
      avoid: ['Azules muy fríos, rosas neón, plateados']
    },
    neutro: {
      name: 'Tono Neutro',
      description: 'Venas azul-verdosas, equilibrado',
      colors: [
        'Gris en todas sus tonalidades',
        'Jade, verde menta',
        'Rosa palo',
        'Azul petróleo',
        'Beige rosado',
        'Prácticamente todos los colores'
      ],
      avoid: ['Colores muy saturados sin balance']
    }
  };

  const handleSubmit = () => {
    if (bodyType && skinTone) {
      setResults({
        body: bodyTypes[bodyType],
        skin: skinTones[skinTone]
      });
      setStep(3);
    }
  };

  const reset = () => {
    setStep(1);
    setBodyType('');
    setSkinTone('');
    setResults(null);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-purple-50 to-blue-50 p-4 md:p-8">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="flex items-center justify-center gap-3 mb-4">
            <Shirt className="w-10 h-10 text-purple-600" />
            <h1 className="text-4xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
              Fashion Advisor
            </h1>
          </div>
          <p className="text-gray-600 text-lg">Descubre el estilo perfecto para ti</p>
        </div>

        {/* Progress Steps */}
        <div className="flex justify-center mb-8">
          <div className="flex items-center gap-2">
            <div className={`flex items-center justify-center w-10 h-10 rounded-full ${step >= 1 ? 'bg-purple-600 text-white' : 'bg-gray-200'}`}>
              <User className="w-5 h-5" />
            </div>
            <div className={`w-16 h-1 ${step >= 2 ? 'bg-purple-600' : 'bg-gray-200'}`} />
            <div className={`flex items-center justify-center w-10 h-10 rounded-full ${step >= 2 ? 'bg-purple-600 text-white' : 'bg-gray-200'}`}>
              <Palette className="w-5 h-5" />
            </div>
            <div className={`w-16 h-1 ${step >= 3 ? 'bg-purple-600' : 'bg-gray-200'}`} />
            <div className={`flex items-center justify-center w-10 h-10 rounded-full ${step >= 3 ? 'bg-purple-600 text-white' : 'bg-gray-200'}`}>
              <Star className="w-5 h-5" />
            </div>
          </div>
        </div>

        {/* Step 1: Body Type */}
        {step === 1 && (
          <div className="bg-white rounded-3xl shadow-2xl p-8 animate-fadeIn">
            <h2 className="text-3xl font-bold text-gray-800 mb-6 flex items-center gap-3">
              <User className="w-8 h-8 text-purple-600" />
              Selecciona tu tipo de cuerpo
            </h2>
            
            <div className="grid md:grid-cols-2 gap-4 mb-6">
              {Object.entries(bodyTypes).map(([key, type]) => (
                <button
                  key={key}
                  onClick={() => setBodyType(key)}
                  className={`p-6 rounded-2xl border-2 transition-all text-left ${
                    bodyType === key
                      ? 'border-purple-600 bg-purple-50 shadow-lg scale-105'
                      : 'border-gray-200 hover:border-purple-300 hover:shadow-md'
                  }`}
                >
                  <h3 className="font-bold text-lg text-gray-800 mb-2">{type.name}</h3>
                  <p className="text-gray-600 text-sm">{type.description}</p>
                </button>
              ))}
            </div>

            <button
              onClick={() => bodyType && setStep(2)}
              disabled={!bodyType}
              className="w-full bg-gradient-to-r from-purple-600 to-pink-600 text-white py-4 rounded-xl font-semibold text-lg hover:shadow-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            >
              Continuar
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        )}

        {/* Step 2: Skin Tone */}
        {step === 2 && (
          <div className="bg-white rounded-3xl shadow-2xl p-8 animate-fadeIn">
            <h2 className="text-3xl font-bold text-gray-800 mb-6 flex items-center gap-3">
              <Palette className="w-8 h-8 text-purple-600" />
              Selecciona tu tono de piel
            </h2>

            <div className="bg-blue-50 border border-blue-200 rounded-xl p-4 mb-6 flex gap-3">
              <Info className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
              <p className="text-sm text-blue-800">
                <strong>Tip:</strong> Observa las venas de tu muñeca bajo luz natural. Si son azuladas, tienes tono frío. Si son verdosas, tono cálido. Si no puedes distinguir, tono neutro.
              </p>
            </div>

            <div className="grid gap-4 mb-6">
              {Object.entries(skinTones).map(([key, tone]) => (
                <button
                  key={key}
                  onClick={() => setSkinTone(key)}
                  className={`p-6 rounded-2xl border-2 transition-all text-left ${
                    skinTone === key
                      ? 'border-purple-600 bg-purple-50 shadow-lg scale-105'
                      : 'border-gray-200 hover:border-purple-300 hover:shadow-md'
                  }`}
                >
                  <h3 className="font-bold text-lg text-gray-800 mb-2">{tone.name}</h3>
                  <p className="text-gray-600 text-sm">{tone.description}</p>
                </button>
              ))}
            </div>

            <div className="flex gap-3">
              <button
                onClick={() => setStep(1)}
                className="flex-1 bg-gray-200 text-gray-700 py-4 rounded-xl font-semibold text-lg hover:bg-gray-300 transition-all"
              >
                Atrás
              </button>
              <button
                onClick={handleSubmit}
                disabled={!skinTone}
                className="flex-1 bg-gradient-to-r from-purple-600 to-pink-600 text-white py-4 rounded-xl font-semibold text-lg hover:shadow-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
              >
                Ver Resultados
                <Star className="w-5 h-5" />
              </button>
            </div>
          </div>
        )}

        {/* Step 3: Results */}
        {step === 3 && results && (
          <div className="space-y-6 animate-fadeIn">
            {/* Body Type Results */}
            <div className="bg-white rounded-3xl shadow-2xl p-8">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center">
                  <Shirt className="w-6 h-6 text-purple-600" />
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-gray-800">{results.body.name}</h2>
                  <p className="text-gray-600">{results.body.description}</p>
                </div>
              </div>

              <div className="mb-6">
                <h3 className="font-bold text-lg text-gray-800 mb-3 flex items-center gap-2">
                  <Star className="w-5 h-5 text-yellow-500" />
                  Prendas recomendadas:
                </h3>
                <div className="grid gap-2">
                  {results.body.clothing.map((item, index) => (
                    <div key={index} className="flex items-start gap-3 p-3 bg-purple-50 rounded-lg">
                      <ChevronRight className="w-5 h-5 text-purple-600 flex-shrink-0 mt-0.5" />
                      <span className="text-gray-700">{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-gradient-to-r from-purple-100 to-pink-100 rounded-xl p-4">
                <h4 className="font-bold text-gray-800 mb-2">Estilos destacados:</h4>
                <div className="flex flex-wrap gap-2">
                  {results.body.styles.map((style, index) => (
                    <span key={index} className="bg-white px-4 py-2 rounded-full text-sm font-medium text-gray-700 shadow-sm">
                      {style}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Skin Tone Results */}
            <div className="bg-white rounded-3xl shadow-2xl p-8">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 bg-pink-100 rounded-full flex items-center justify-center">
                  <Palette className="w-6 h-6 text-pink-600" />
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-gray-800">{results.skin.name}</h2>
                  <p className="text-gray-600">{results.skin.description}</p>
                </div>
              </div>

              <div className="mb-6">
                <h3 className="font-bold text-lg text-gray-800 mb-3 flex items-center gap-2">
                  <Star className="w-5 h-5 text-yellow-500" />
                  Colores que te favorecen:
                </h3>
                <div className="grid md:grid-cols-2 gap-2">
                  {results.skin.colors.map((color, index) => (
                    <div key={index} className="flex items-center gap-3 p-3 bg-pink-50 rounded-lg">
                      <div className="w-4 h-4 rounded-full bg-gradient-to-br from-pink-400 to-purple-400" />
                      <span className="text-gray-700">{color}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-red-50 border border-red-200 rounded-xl p-4">
                <h4 className="font-bold text-red-800 mb-2">Colores a evitar:</h4>
                <p className="text-red-700 text-sm">{results.skin.avoid.join(', ')}</p>
              </div>
            </div>

            <button
              onClick={reset}
              className="w-full bg-gradient-to-r from-purple-600 to-pink-600 text-white py-4 rounded-xl font-semibold text-lg hover:shadow-lg transition-all"
            >
              Hacer nueva consulta
            </button>
          </div>
        )}
      </div>

      <style jsx>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-fadeIn {
          animation: fadeIn 0.5s ease-out;
        }
      `}</style>
    </div>
  );
};

export default FashionAdvisor;