insert into affiliate_programs (name,network,disclosure) values
('Awin Demo','awin','Podemos recibir comisión'),
('Impact Demo','impact','Podemos recibir comisión'),
('Directo','direct','Sin comisión afiliada');

insert into categories (slug,name,intro,methodology,updated_at,status) values
('seguro-impago-alquiler','Seguro de impago de alquiler','Comparativa de coberturas y tiempos de carencia.','Ponderamos cobertura, franquicias, UX de siniestros y precio.','2026-02-27','published'),
('gestion-integral-alquiler','Gestión integral del alquiler','Servicios para delegar gestión completa del inmueble.','Ponderamos SLA, servicios incluidos, comisiones y transparencia.','2026-02-27','published'),
('herramientas-inversion-rentabilidad','Herramientas de inversión y rentabilidad','Software y servicios para analizar operaciones.','Ponderamos precisión, automatización y soporte.','2026-02-27','published'),
('tasacion-reforma-servicios-inversores','Tasación, reforma y servicios para inversores','Proveedores para due diligence y mejora del activo.','Ponderamos tiempos, cobertura geográfica y coste.','2026-02-27','published');

insert into offers (category_id,affiliate_program_id,slug,name,summary,pros,cons,target_url,link_mode,status,updated_at,last_verified_at) values
(1,1,'seguro-escudo-ejemplo','Seguro Escudo Ejemplo','Cobertura jurídica + renta 12 meses (Ejemplo).','Cobertura amplia|Alta digitalización','Prima media-alta','https://partner.example/escudo','affiliate','published','2026-02-27','2026-02-27'),
(1,2,'impago-pro-ejemplo','Impago Pro Ejemplo','Incluye defensa y actos vandálicos (Ejemplo).','Precio competitivo|Red peritos','Más exclusiones','https://partner.example/impago','affiliate','published','2026-02-27','2026-02-27'),
(1,3,'renta-safe-directo-ejemplo','Renta Safe Directo Ejemplo','Venta directa con asistencia telefónica (Ejemplo).','Atención humana|Onboarding rápido','Menos integraciones','https://direct.example/rentasafe','direct','draft','2026-02-27','2026-02-27'),
(2,1,'gestion-total-ejemplo','Gestión Total Ejemplo','Gestión integral con reporte mensual (Ejemplo).','Cobro garantizado|Portal propietario','Setup inicial lento','https://partner.example/gestion-total','affiliate','published','2026-02-27','2026-02-27'),
(2,2,'alquiler360-ejemplo','Alquiler360 Ejemplo','Gestión comercial + incidencias (Ejemplo).','Buena cobertura|App inquilino','Comisión variable','https://partner.example/alquiler360','affiliate','published','2026-02-27','2026-02-27'),
(2,3,'gestiona-facil-ejemplo','GestionaFácil Ejemplo','Gestión básica remota (Ejemplo).','Precio bajo|Sin permanencia','No incluye visitas','https://direct.example/gestionafacil','direct','draft','2026-02-27','2026-02-27'),
(3,1,'renttool-pro-ejemplo','RentTool Pro Ejemplo','Analítica de rentabilidad avanzada (Ejemplo).','Integración bancos|Escenarios','Curva aprendizaje','https://partner.example/renttool','affiliate','published','2026-02-27','2026-02-27'),
(3,2,'flip-analyzer-ejemplo','Flip Analyzer Ejemplo','Modelo para BRRR y flips (Ejemplo).','Plantillas rápidas|KPIs claros','Sin app móvil','https://partner.example/flip','affiliate','published','2026-02-27','2026-02-27'),
(3,3,'yield-kit-directo-ejemplo','YieldKit Directo Ejemplo','Suite simple para pequeños inversores (Ejemplo).','UI simple|Precio fijo','Menos módulos','https://direct.example/yieldkit','direct','draft','2026-02-27','2026-02-27'),
(4,1,'tasavalor-ejemplo','TasaValor Ejemplo','Tasación homologada exprés (Ejemplo).','Entrega 72h|Cobertura nacional','Coste premium','https://partner.example/tasavalor','affiliate','published','2026-02-27','2026-02-27'),
(4,2,'reforma-smart-ejemplo','Reforma Smart Ejemplo','Gestión de reforma llave en mano (Ejemplo).','Presupuesto cerrado|Control obra','Cobertura parcial','https://partner.example/reforma-smart','affiliate','published','2026-02-27','2026-02-27'),
(4,3,'duediligence-pro-ejemplo','DueDiligence Pro Ejemplo','Servicio técnico/legal para inversores (Ejemplo).','Equipo mixto|Informe detallado','Plazo 10 días','https://direct.example/duediligence','direct','draft','2026-02-27','2026-02-27');
