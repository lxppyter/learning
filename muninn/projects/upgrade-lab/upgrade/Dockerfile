FROM postgres:19
# Resmi imajın PGDG apt kaynağına 15 ve 16 bileşenlerini ekleyip eski sürümlerin binary'lerini kur
RUN sed -i 's/$/ 15 16/' /etc/apt/sources.list.d/pgdg.list \
 && apt-get update \
 && apt-get install -y --no-install-recommends postgresql-15 postgresql-16 \
 && rm -rf /var/lib/apt/lists/*
