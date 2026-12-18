.PHONY: build test demo grafico serve assets check clean
build:
	./bin/ara1597 --version
test:
	node --test tests/*.test.ts
demo:
	./bin/ara1597 demo
grafico:
	./bin/ara1597 grafico assets/grafico.svg
serve:
	./bin/ara1597 serve
assets:
	python3 tools/make_assets.py
check: test
	./bin/ara1597 grafico /tmp/ara1597-grafico-check.svg
	diff assets/grafico.svg /tmp/ara1597-grafico-check.svg
	./bin/ara1597 demo > /dev/null
	./bin/ara1597 calendar exemplo/dados.json > /dev/null
clean:
	rm -rf node_modules dist
