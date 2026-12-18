FROM postgres:19
# Resmi imajın PGDG apt kaynağına 16 bileşenini ekleyip PG16 binary'lerini kur
RUN sed -i 's/$/ 16/' /etc/apt/sources.list.d/pgdg.list \
 && apt-get update \
 && apt-get install -y --no-install-recommends postgresql-16 \
 && rm -rf /var/lib/apt/lists/*
