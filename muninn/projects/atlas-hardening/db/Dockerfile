FROM postgres:19
# pgBackRest ve ps/top: container yeniden oluşturulsa da kurulu kalsınlar
RUN apt-get update \
 && apt-get install -y --no-install-recommends pgbackrest procps \
 && rm -rf /var/lib/apt/lists/* \
 && mkdir -p /var/lib/pgbackrest \
 && chown postgres:postgres /var/lib/pgbackrest
