#!/bin/bash
# p95 latency of a pgbench run, from its log files: ./p95.sh <log-prefix>
# Column 3 of a pgbench log line is the transaction time in microseconds.
set -e
cat "$1".* | awk '{print $3}' | sort -n | awk '{a[NR]=$1} END {printf "%s p95: %.2f ms (%d işlem)\n", "'"$1"'", a[int(NR*0.95)]/1000, NR}'
