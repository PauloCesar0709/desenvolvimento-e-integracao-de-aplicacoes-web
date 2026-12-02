package com.pokedex.api.seed;

import java.util.ArrayList;
import java.util.HashMap;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Locale;
import java.util.Map;
import java.util.regex.Matcher;
import java.util.regex.Pattern;

/**
 * Lê os comandos "INSERT INTO Tabela (colunas) VALUES (...), (...);" do Script_Pokedex.sql
 * e devolve as linhas de cada tabela como mapas "coluna -> valor".
 * Não depende de MySQL: o script serve apenas como fonte de dados para o MongoDB.
 */
public final class SqlScriptParser {

    private static final Pattern INSERT = Pattern.compile(
            "INSERT\\s+INTO\\s+`?(\\w+)`?\\s*\\(([^)]*)\\)\\s*VALUES",
            Pattern.CASE_INSENSITIVE);

    private SqlScriptParser() {
    }

    /** Tabelas indexadas pelo nome em minúsculas; cada linha preserva a ordem do script. */
    public static Map<String, List<Map<String, String>>> parse(String sql) {
        Map<String, List<Map<String, String>>> tables = new HashMap<>();
        Matcher matcher = INSERT.matcher(sql);
        int position = 0;

        while (matcher.find(position)) {
            String table = matcher.group(1).toLowerCase(Locale.ROOT);
            List<String> columns = new ArrayList<>();
            for (String column : matcher.group(2).split(",")) {
                columns.add(column.replace("`", "").trim());
            }

            List<List<String>> tuples = new ArrayList<>();
            position = readTuples(sql, matcher.end(), tuples);

            List<Map<String, String>> rows = tables.computeIfAbsent(table, key -> new ArrayList<>());
            for (List<String> values : tuples) {
                if (values.size() != columns.size()) {
                    throw new IllegalStateException("Linha com quantidade de valores inválida na tabela " + table);
                }
                Map<String, String> row = new LinkedHashMap<>();
                for (int i = 0; i < columns.size(); i++) {
                    row.put(columns.get(i), values.get(i));
                }
                rows.add(row);
            }
        }
        return tables;
    }

    /** Lê as tuplas "(v1, 'texto', ...)" até o ";" e retorna a posição após ele. */
    private static int readTuples(String sql, int start, List<List<String>> tuples) {
        List<String> current = null;
        StringBuilder value = new StringBuilder();
        boolean inString = false;
        boolean quoted = false;
        int i = start;

        while (i < sql.length()) {
            char c = sql.charAt(i);

            if (inString) {
                if (c == '\'') {
                    if (i + 1 < sql.length() && sql.charAt(i + 1) == '\'') {
                        value.append('\''); // aspas escapadas: 'Farfetch''d'
                        i++;
                    } else {
                        inString = false;
                    }
                } else {
                    value.append(c);
                }
            } else if (c == '\'') {
                inString = true;
                quoted = true;
                value.setLength(0); // descarta espaços antes da aspa
            } else if (c == '(' && current == null) {
                current = new ArrayList<>();
                value.setLength(0);
                quoted = false;
            } else if ((c == ',' || c == ')') && current != null) {
                current.add(quoted ? value.toString() : value.toString().trim());
                value.setLength(0);
                quoted = false;
                if (c == ')') {
                    tuples.add(current);
                    current = null;
                }
            } else if (c == ';' && current == null) {
                return i + 1;
            } else if (current != null && !quoted) {
                value.append(c);
            }
            i++;
        }
        return i;
    }
}
