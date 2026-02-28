import { useState, useCallback } from 'react';

export function useMonthFilter() {
  const now = new Date();
  const [mes, setMes] = useState(now.getMonth() + 1);
  const [ano, setAno] = useState(now.getFullYear());

  const nextMonth = useCallback(() => {
    if (mes === 12) { setMes(1); setAno((y) => y + 1); }
    else setMes((m) => m + 1);
  }, [mes]);

  const prevMonth = useCallback(() => {
    if (mes === 1) { setMes(12); setAno((y) => y - 1); }
    else setMes((m) => m - 1);
  }, [mes]);

  const monthNames = [
    'Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho',
    'Julho', 'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro',
  ];

  const label = `${monthNames[mes - 1]} ${ano}`;

  return { mes, ano, setMes, setAno, nextMonth, prevMonth, label };
}
