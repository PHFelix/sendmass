# Auditoria de desempenho — sendmass

Em 27 de agosto de 2026, foi iniciada a auditoria mobile do domínio publicado `https://sendflowev-hjv6orgk.manus.space/` pelo PageSpeed Insights. A API pública retornou limite diário de consultas e a interface web apresentou o estado `Enter a valid URL` também para o domínio temporário de produção, sem fornecer uma pontuação Lighthouse pública utilizável.

Antes da nova publicação, as imagens da primeira dobra foram comprimidas. As quatro cenas documentais brasileiras somam aproximadamente 513 KB e a implementação mantém imagens em formato otimizado no storage, requisitando primeiro apenas a cena de abertura. Também foram removidas dependências globais não usadas, o CSS inicial foi reduzido de 121,99 KB para 23,43 KB e o JavaScript de 545,92 KB para 423,90 KB.

O Lighthouse local não é comparável ao site publicado porque o servidor de produção local devolve o documento HTML nos caminhos `/manus-storage/*`, inflando o peso de rede e o LCP. A medição de nota real deve ser repetida no PageSpeed após a versão revisada estar disponível e a cota pública ser liberada; por isso, não é possível confirmar uma nota acima de 90 nesta execução.

Foi criada uma auditoria local adicional que encaminha corretamente as imagens para o storage publicado e aplica compressão HTTP. Nessa condição, o Lighthouse mobile apontou **78/100**, com FCP de **3,1 s**, LCP de **4,5 s**, TBT de **0 ms** e CLS de **0**. A pontuação acima de 90 não pôde ser confirmada pelo PageSpeed público nesta sessão devido ao limite de consultas e à recusa do domínio temporário pela interface.

Após substituir a hero por três cenários de evento e um bastidor de planejamento, a auditoria Lighthouse local foi repetida. O resultado foi **71/100** no mobile, com FCP de **3,6 s**, LCP de **5,2 s**, TBT de **0 ms** e CLS de **0**. A variação está ligada principalmente à imagem de hero: a experiência visual agora usa uma fotografia de plateia mais detalhada, mas ainda não é possível validar a métrica pública do CDN no PageSpeed nesta sessão.
