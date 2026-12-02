# Lista de tarefas

Aplicação em HTML, CSS e JavaScript para organizar tarefas no navegador. Ao concluir uma atividade, você pode ocultá-la para manter o foco nas pendentes e exibi-la novamente quando precisar.

## Como usar

1. Digite uma atividade e pressione **Enter** ou clique em **Adicionar**.
2. Use **Editar** para alterar o texto. Cancelar a edição preserva o conteúdo anterior.
3. Marque a caixa ao lado da tarefa para concluí-la. Desmarque para reabri-la.
4. Use **Ocultar** em uma tarefa concluída. O botão **Mostrar tarefas ocultas** traz todas de volta com o estado de conclusão preservado.

## Armazenamento

A lista usa o `localStorage` do navegador. Ao reabrir o mesmo endereço no mesmo perfil, as tarefas mantêm o texto, a ordem e os estados de conclusão e visibilidade. Os dados ficam no dispositivo. Se o navegador bloquear a gravação, a página avisa que as alterações valem apenas para a aba atual.

A aplicação lê listas da versão anterior salvas na chave `tasks`. Como aquela versão gravava somente o identificador e o texto, essas tarefas aparecem inicialmente como pendentes.
