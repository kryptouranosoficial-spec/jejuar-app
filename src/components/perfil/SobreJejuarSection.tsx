/**
 * @file SobreJejuarSection.tsx
 * @description Subtela interna completa "Sobre o Jejuar" acessada dentro da aba Perfil.
 * Segue exatamente o mesmo padrão arquitetural e paleta clara (Light Mode) do aplicativo Jejuar:
 * - Assume 100% da viewport mobile (fixed inset-0 z-[60]) com suporte às Safe Areas (topo e rodapé).
 * - Apresenta a Declaração de Missão Oficial da marca Jejuar (46 palavras, parágrafo único) em destaque claro esmeralda.
 * - Destaca o Diferencial Competitivo Exclusivo (A Tríade: Jejum + Bioimpedância Preditiva + Hidratação).
 * - Lista os Valores Fundamentais (Ciência Acessível, Resiliência Sem Culpa e Precisão Biométrica).
 * - Exibe o compromisso ético e de privacidade de dados (LGPD).
 */

import React from 'react';
import {
  ArrowLeft,
  Flame,
  Activity,
  Droplets,
  BookOpen,
  HeartHandshake,
  ScanLine,
  ShieldCheck,
  Sparkles,
  Users,
  CheckCircle2,
} from 'lucide-react';

interface SobreJejuarSectionProps {
  /** Callback acionado ao clicar no botão de voltar para retornar à visão geral do Perfil */
  onVoltar: () => void;
}

/** Interface de tipagem para cada elemento da Tríade Exclusiva (Diferencial Competitivo) */
interface ItemTriadeExclusiva {
  id: string;
  titulo: string;
  subtitulo: string;
  descricao: string;
  icone: React.ElementType;
  classesIcone: string;
  classesBadge: string;
}

/** Interface de tipagem para os Valores Fundamentais da marca Jejuar */
interface PilarValorMarca {
  id: string;
  titulo: string;
  descricao: string;
  icone: React.ElementType;
  classesIcone: string;
}

/**
 * Declaração de Missão Oficial do Jejuar (46 palavras, parágrafo único)
 * Sintetiza propósito, público-alvo duplo (iniciantes e entusiastas), valores e diferencial competitivo.
 */
export const DECLARACAO_MISSAO_OFICIAL =
  'Transformar o jejum intermitente em uma jornada de saúde e longevidade guiada por ciência acessível e resiliência sem culpa, unindo o cruzamento exclusivo entre jejum, bioimpedância preditiva e hidratação com precisão biométrica para empoderar iniciantes e entusiastas a conquistarem resultados reais no seu próprio ritmo.';

/**
 * Lista estruturada com o Diferencial Competitivo (USP):
 * O cruzamento único entre Jejum + Bioimpedância Preditiva + Hidratação.
 */
const TRIADE_DIFERENCIAL_COMPETITIVO: ItemTriadeExclusiva[] = [
  {
    id: 'jejum_metabolico',
    titulo: 'Jejum Metabólico Guiado',
    subtitulo: 'Estágios Fisiológicos em Tempo Real',
    descricao:
      'Acompanhamento visual de cada fase do seu corpo — da queda da insulina à lipólise, cetose e autofagia celular.',
    icone: Flame,
    classesIcone: 'bg-amber-50 text-amber-600',
    classesBadge: 'bg-amber-50 text-amber-700 border border-amber-200/70',
  },
  {
    id: 'bioimpedancia_preditiva',
    titulo: 'Bioimpedância Preditiva',
    subtitulo: 'Composição Corporal & Simulação',
    descricao:
      'Leitura clínica de massa muscular, gordura visceral e taxa metabólica basal para prever e proteger sua massa magra.',
    icone: Activity,
    classesIcone: 'bg-emerald-50 text-[#00C975]',
    classesBadge: 'bg-emerald-50 text-emerald-700 border border-emerald-200/70',
  },
  {
    id: 'hidratacao_celular',
    titulo: 'Hidratação Celular Inteligente',
    subtitulo: 'Sinergia Hídrica & Saciedade',
    descricao:
      'Cruzamento direto entre ingestão de água, equilíbrio eletrolítico e desempenho metabólico durante as janelas de jejum.',
    icone: Droplets,
    classesIcone: 'bg-sky-50 text-sky-600',
    classesBadge: 'bg-sky-50 text-sky-700 border border-sky-200/70',
  },
];

/**
 * Lista estruturada com os 3 Valores Fundamentais inegociáveis da marca Jejuar.
 */
const PILARES_VALORES_FUNDAMENTAIS: PilarValorMarca[] = [
  {
    id: 'ciencia_acessivel',
    titulo: 'Ciência Acessível',
    descricao:
      'Traduzimos a fisiologia complexa do metabolismo em orientações claras, visuais e práticas tanto para quem está no primeiro jejum quanto para praticantes avançados.',
    icone: BookOpen,
    classesIcone: 'bg-blue-50 text-blue-600',
  },
  {
    id: 'resiliencia_sem_culpa',
    titulo: 'Resiliência Sem Culpa',
    descricao:
      'Substituímos a cultura punitiva das dietas restritivas pelo acolhimento psicológico: um dia fora do plano não apaga sua evolução, apenas recalibra sua rota.',
    icone: HeartHandshake,
    classesIcone: 'bg-emerald-50 text-[#00C975]',
  },
  {
    id: 'precisao_biometrica',
    titulo: 'Precisão Biométrica',
    descricao:
      'Vamos muito além do peso na balança, integrando medidas anatômicas, evolução de IMC, hidratação e indicadores de bioimpedância para decisões seguras.',
    icone: ScanLine,
    classesIcone: 'bg-purple-50 text-purple-600',
  },
];

/**
 * Subcomponente modular para renderizar o Card Heroico com a Declaração de Missão Oficial
 * utilizando a paleta clara harmonizada (branco e verde esmeralda suave) do aplicativo.
 */
const CardHeroMissao: React.FC = () => {
  return (
    <section
      aria-label="Nossa Missão Oficial"
      className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-emerald-50/80 via-white to-teal-50/50 p-5 shadow-sm border border-emerald-100/90"
    >
      {/* Brilho decorativo sutil no fundo */}
      <div
        className="pointer-events-none absolute -right-12 -top-12 h-36 w-36 rounded-full bg-[#00C975]/10 blur-2xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-12 -left-12 h-32 w-32 rounded-full bg-teal-400/10 blur-2xl"
        aria-hidden="true"
      />

      {/* Cabeçalho de Identidade da Marca */}
      <div className="relative z-10 flex items-center justify-between gap-3 mb-4">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-emerald-100/80 border border-emerald-200/80 flex items-center justify-center shadow-2xs">
            <Sparkles className="w-6 h-6 text-[#00C975] stroke-[2]" />
          </div>
          <div>
            <div className="flex items-center gap-2 flex-wrap">
              <h2 className="text-lg font-extrabold tracking-tight text-[#0B2246]">
                Jejuar
              </h2>
              <span className="text-[10px] font-black uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-900 border border-emerald-300/80">
                Saúde & Longevidade
              </span>
            </div>
            <p className="text-xs text-slate-500 font-medium mt-0.5">
              Inteligência Metabólica & Biometria
            </p>
          </div>
        </div>
      </div>

      {/* Bloco da Declaração de Missão em Parágrafo Único */}
      <div className="relative z-10 rounded-2xl bg-white/95 p-4 border border-emerald-100 shadow-2xs">
        <span className="inline-block text-[11px] font-extrabold uppercase tracking-wider text-[#009E5B] mb-1.5">
          Nossa Declaração de Missão
        </span>
        <p className="text-[14px] leading-relaxed font-semibold text-[#0B2246]">
          “{DECLARACAO_MISSAO_OFICIAL}”
        </p>
      </div>

      {/* Rodapé de Público-Alvo (Iniciantes & Entusiastas) */}
      <div className="relative z-10 mt-3.5 pt-3 border-t border-emerald-100/80 flex items-center justify-between gap-2 text-[11px] text-slate-600 font-medium">
        <div className="flex items-center gap-1.5">
          <Users className="w-4 h-4 text-[#00C975] stroke-[2] shrink-0" />
          <span>Para iniciantes acolhidos e entusiastas guiados por dados</span>
        </div>
      </div>
    </section>
  );
};

/**
 * Subcomponente modular para exibir o Diferencial Competitivo (A Tríade Exclusiva).
 */
const SecaoTriadeCompetitiva: React.FC = () => {
  return (
    <section className="bg-white rounded-3xl p-4 border border-slate-100 shadow-2xs space-y-3.5">
      <div>
        <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#009E5B] block">
          Diferencial Exclusivo
        </span>
        <h3 className="text-base font-extrabold text-[#0B2246] tracking-tight mt-0.5">
          A Tríade Metabólica Integrada
        </h3>
        <p className="text-[13px] text-slate-500 leading-relaxed mt-1">
          Enquanto aplicativos comuns contam apenas horas, o Jejuar cruza três dimensões biológicas para proteger sua saúde:
        </p>
      </div>

      <div className="space-y-2.5">
        {TRIADE_DIFERENCIAL_COMPETITIVO.map((item, index) => {
          const Icone = item.icone;
          return (
            <div
              key={item.id}
              className="rounded-2xl p-3.5 bg-slate-50/80 border border-slate-100 flex items-start gap-3"
            >
              <div
                className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 mt-0.5 ${item.classesIcone}`}
              >
                <Icone className="w-5 h-5 stroke-[1.9]" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between gap-2 flex-wrap">
                  <h4 className="text-sm font-extrabold text-[#0B2246]">
                    {index + 1}. {item.titulo}
                  </h4>
                  <span
                    className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${item.classesBadge}`}
                  >
                    {item.subtitulo}
                  </span>
                </div>
                <p className="text-[13px] text-slate-600 leading-relaxed mt-1">
                  {item.descricao}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};

/**
 * Subcomponente modular para exibir os 3 Valores Fundamentais da marca.
 */
const SecaoValoresFundamentais: React.FC = () => {
  return (
    <section className="bg-white rounded-3xl p-4 border border-slate-100 shadow-2xs space-y-3.5">
      <div>
        <span className="text-[11px] font-extrabold uppercase tracking-wider text-slate-400 block">
          Nossos Pilares
        </span>
        <h3 className="text-base font-extrabold text-[#0B2246] tracking-tight mt-0.5">
          Valores que Guiam Cada Decisão
        </h3>
      </div>

      <div className="divide-y divide-slate-100">
        {PILARES_VALORES_FUNDAMENTAIS.map((pilar) => {
          const Icone = pilar.icone;
          return (
            <div key={pilar.id} className="py-3 first:pt-1 last:pb-1 flex items-start gap-3">
              <div
                className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 mt-0.5 ${pilar.classesIcone}`}
              >
                <Icone className="w-4 h-4 stroke-[2]" />
              </div>
              <div className="flex-1">
                <h4 className="text-sm font-bold text-[#0B2246]">
                  {pilar.titulo}
                </h4>
                <p className="text-[13px] text-slate-600 leading-relaxed mt-0.5">
                  {pilar.descricao}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};

/**
 * Componente principal da subtela "Sobre o Jejuar".
 */
export const SobreJejuarSection: React.FC<SobreJejuarSectionProps> = ({ onVoltar }) => {
  return (
    <div
      className="fixed inset-0 z-[60] bg-[#F1F5F9] flex justify-center items-center select-none animate-in fade-in duration-200"
      data-purpose="sobre-jejuar-fullscreen-overlay"
    >
      {/* Container Mobile de Tela Cheia (Encobre AppHeader no topo e MenuInferior no rodapé) */}
      <div className="w-full max-w-[430px] h-[100dvh] bg-[#F5F9FC] flex flex-col justify-between relative shadow-2xl overflow-hidden">
        {/* ==================== CABEÇALHO FIXO SUPERIOR ==================== */}
        <header className="shrink-0 z-20 bg-white/95 backdrop-blur-md border-b border-slate-200/80 px-4 pb-3 pt-[max(12px,env(safe-area-inset-top,12px))] flex items-center justify-between">
          <button
            type="button"
            onClick={onVoltar}
            aria-label="Voltar para a tela de perfil"
            className="min-h-[44px] min-w-[44px] -ml-1.5 rounded-2xl flex items-center justify-center text-[#0B2246] hover:bg-slate-100 focus:outline-none focus:ring-2 focus:ring-emerald-500/40 active:scale-95 transition-all cursor-pointer"
          >
            <ArrowLeft className="w-5 h-5 stroke-[2.2]" />
          </button>

          <h1 className="text-[17px] font-extrabold text-[#0B2246] tracking-tight">
            Sobre o Jejuar
          </h1>

          {/* Espaçador simétrico de 44px para centralização exata */}
          <div className="min-w-[44px] min-h-[44px]" aria-hidden="true" />
        </header>

        {/* ==================== ÁREA CENTRAL ROLÁVEL ==================== */}
        <main className="flex-1 w-full overflow-y-auto px-4 pt-4 pb-8 space-y-4">
          {/* 1. Card Heroico com a Declaração de Missão Oficial */}
          <CardHeroMissao />

          {/* 2. Diferencial Competitivo: A Tríade Exclusiva */}
          <SecaoTriadeCompetitiva />

          {/* 3. Valores Fundamentais da Marca */}
          <SecaoValoresFundamentais />

          {/* 4. Compromisso com a Privacidade, Ciência e LGPD */}
          <section className="bg-emerald-50/70 rounded-3xl p-4 border border-emerald-200/70 flex items-start gap-3">
            <div className="w-9 h-9 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0 mt-0.5">
              <ShieldCheck className="w-5 h-5 stroke-[1.9]" />
            </div>
            <div>
              <h4 className="text-sm font-bold text-emerald-950">
                Compromisso Ético & Privacidade (LGPD)
              </h4>
              <p className="text-[13px] text-emerald-800/90 leading-relaxed mt-0.5">
                Seus dados biométricos, exames de bioimpedância e histórico de jejum pertencem exclusivamente a você, com exportação transparente a qualquer momento.
              </p>
            </div>
          </section>
        </main>

        {/* ==================== RODAPÉ FIXO NA ZONA DO POLEGAR (SAFE AREA) ==================== */}
        <footer className="shrink-0 z-20 bg-white/95 backdrop-blur-md border-t border-slate-200/80 px-4 pt-3 pb-[max(16px,env(safe-area-inset-bottom,16px))]">
          <button
            type="button"
            onClick={onVoltar}
            className="w-full min-h-[48px] rounded-2xl bg-[#00C975] hover:bg-[#00b569] text-white font-extrabold text-[15px] shadow-md shadow-emerald-500/20 flex items-center justify-center gap-2 focus:outline-none focus:ring-2 focus:ring-emerald-500/50 active:scale-[0.98] transition-all cursor-pointer"
          >
            <CheckCircle2 className="w-5 h-5 stroke-[2]" />
            <span>Voltar ao Meu Perfil</span>
          </button>
        </footer>
      </div>
    </div>
  );
};
