<!DOCTYPE html>
<html lang="es">
<head>
<meta charset="UTF-8">
<title>Parque Arauco</title>
<link rel="stylesheet" href="/shared/css/base.css">
<link rel="stylesheet" href="./css/theme.css">
<script src="https://cdn.jsdelivr.net/npm/gsap@3/dist/gsap.min.js"></script>
<script src="https://cdn.jsdelivr.net/npm/gsap@3/dist/ScrollTrigger.min.js"></script>
<script src="https://cdn.jsdelivr.net/npm/chart.js"></script>
</head>
<body>

<div class="progress"></div>

<section class="hero">
<h1>Parque Arauco</h1>
<p>De Shopping Center a Life Center</p>
</section>

<section class="kpis">
<h2>KPIs</h2>
<div>
<h3 data-counter="3">0</h3>
<h3 data-counter="250">0</h3>
<h3 data-counter="65">0</h3>
</div>
</section>

<section class="chart">
<canvas id="growthChart"></canvas>
</section>

<script src="/shared/js/core.js"></script>
<script src="./js/main.js"></script>
</body>
</html>