#!/bin/sh

curl --json @location.json http://localhost:1989/location
curl --json @location2.json http://localhost:1989/location

for i in $(seq 1 10); do
	curl --json @review.json http://localhost:1989/review
done
