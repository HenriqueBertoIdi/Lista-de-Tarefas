# Lista de tarefas

Aplicação em HTML, CSS e JavaScript para organizar tarefas no navegador. Ao concluir uma atividade, você pode ocultá-la para manter o foco nas pendentes e exibi-la novamente quando precisar.

![Lista com tarefas pendentes e uma tarefa concluída](docs/lista.png)

## Como executar

Baixe e extraia o projeto. Abra o arquivo `index.html` no navegador. A aplicação funciona offline e dispensa instalação de pacotes.

Para testar com um endereço local fixo, execute `python -m http.server 8000` na pasta que contém o HTML e abra **http://localhost:8000**. No Windows, também é possível usar `py -m http.server 8000`.

## Como usar

1. Digite uma atividade e pressione **Enter** ou clique em **Adicionar**.
2. Use **Editar** para alterar o texto. Cancelar a edição preserva o conteúdo anterior.
3. Marque a caixa ao lado da tarefa para concluí-la. Desmarque para reabri-la.
4. Use **Ocultar** em uma tarefa concluída. O botão **Mostrar tarefas ocultas** traz todas de volta com o estado de conclusão preservado.

## Armazenamento

A lista usa o `localStorage` do navegador. Ao reabrir o mesmo endereço no mesmo perfil, as tarefas mantêm o texto, a ordem e os estados de conclusão e visibilidade. Os dados ficam no dispositivo. Se o navegador bloquear a gravação, a página avisa que as alterações valem apenas para a aba atual.

A aplicação lê listas da versão anterior salvas na chave `tasks`. Como aquela versão gravava somente o identificador e o texto, essas tarefas aparecem inicialmente como pendentes.

## Estrutura

| Arquivo | Função |
| --- | --- |
| `index.html` | Formulário e área da lista. |
| `style.css` | Apresentação da lista e adaptação a telas menores. |
| `script.js` | Cadastro, edição, conclusão, visibilidade e armazenamento das tarefas. |
| `docs/lista.png` | Captura da aplicação em uso. |
