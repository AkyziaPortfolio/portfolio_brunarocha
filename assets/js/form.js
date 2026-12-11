const form = document.getElementById('contact-form');
			form.addEventListener('submit', async (event) => {
				event.preventDefault();
				const data = {
					user: form.user.value,
					email: form.email.value,
					message: form.message.value,
				};

				try {
					const response = await fetch('http://localhost:3002/send-email', {
						method: 'POST',
						headers: { 'Content-Type': 'application/json' },
						body: JSON.stringify(data),
					});

					if (response.ok) {
						alert('Mensagem enviada com sucesso!');
						form.reset();
					} else {
						alert('Falha ao enviar mensagem. Tente novamente.');
					}
				} catch (error) {
					alert('Erro na conexão com o servidor.');
				}
			}); 