.PHONY: build test demo grafico serve assets check clean

build:
	./bin/ara292 --version

test:
	node --test tests/*.test.ts

demo:
	./bin/ara292 demo

grafico:
	./bin/ara292 grafico > assets/grafico.svg

serve:
	./bin/ara292 serve

assets:
	python3 tools/make_assets.py

check: test
	./bin/ara292 grafico > /tmp/ara292-grafico-check.svg
	diff assets/grafico.svg /tmp/ara292-grafico-check.svg
	./bin/ara292 demo > /dev/null
	./bin/ara292 analisar exemplo/encontro.json > /dev/null

clean:
	rm -rf node_modules dist
