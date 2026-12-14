import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import App from '../App'

function solveExpressionText(text: string): number {
  const expr = text.replace(/\s*=\s*\?$/, '').replace(/×/g, '*').replace(/÷/g, '/')
  return Function(`"use strict"; return (${expr});`)() as number
}

describe('Math Adventure integration flow', () => {
  it('lets player choose difficulty and question count, play all 10 questions, see results, and replay', async () => {
    const user = userEvent.setup()
    render(<App />)

    // Verify home screen options & brand logo
    expect(screen.getByRole('img', { name: /Logo Math Adventure/i })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: /Math Adventure/i })).toBeInTheDocument()
    expect(screen.getByRole('radio', { name: /Mudah/i })).toBeInTheDocument()
    expect(screen.getByRole('radio', { name: /Sedang/i })).toBeInTheDocument()
    expect(screen.getByRole('radio', { name: /Sulit/i })).toBeInTheDocument()

    for (const count of [10, 20, 30, 40, 50]) {
      expect(screen.getByRole('radio', { name: `${count} soal` })).toBeInTheDocument()
    }

    await user.click(screen.getByRole('radio', { name: /Sedang/i }))
    await user.click(screen.getByRole('radio', { name: '10 soal' }))
    await user.click(screen.getByRole('button', { name: /Mulai Petualangan/i }))

    // Initial game state
    expect(screen.getByText('Soal 1 dari 10')).toBeInTheDocument()
    expect(screen.getByText('Skor: 0')).toBeInTheDocument()
    expect(screen.getByRole('progressbar')).toHaveAttribute('aria-valuenow', '0')

    // Submit button disabled when empty
    const submitBtn = screen.getByRole('button', { name: /Kirim Jawaban/i })
    expect(submitBtn).toBeDisabled()

    // Pressing Enter on empty input shows hint and does not advance
    const input = screen.getByLabelText(/Jawaban kamu/i)
    await user.type(input, '{Enter}')
    expect(screen.getByRole('alert')).toHaveTextContent(/Masukkan jawaban/i)
    expect(screen.getByText('Soal 1 dari 10')).toBeInTheDocument()

    // Invalid decimal input shows hint and does not advance
    await user.type(input, '3.5')
    await user.click(screen.getByRole('button', { name: /Kirim Jawaban/i }))
    expect(screen.getByRole('alert')).toHaveTextContent(/bilangan bulat/i)
    expect(screen.getByText('Soal 1 dari 10')).toBeInTheDocument()

    // Clear and answer Q1 correctly, Q2 incorrectly, and remaining 8 correctly
    let expectedScore = 0
    for (let i = 0; i < 10; i += 1) {
      expect(screen.getByText(`Soal ${i + 1} dari 10`)).toBeInTheDocument()
      const exprEl = screen.getByTestId('question-expression')
      const correctAns = solveExpressionText(exprEl.textContent ?? '')
      const answerInput = screen.getByLabelText(/Jawaban kamu/i)

      await user.clear(answerInput)
      if (i === 1) {
        // Intentionally wrong answer on Q2
        await user.type(answerInput, String(correctAns + 999))
      } else {
        expectedScore += 1
        await user.type(answerInput, String(correctAns))
      }

      await user.click(screen.getByRole('button', { name: /Kirim Jawaban/i }))

      if (i === 1) {
        expect(screen.getByText('Kurang tepat')).toBeInTheDocument()
        expect(screen.getByTestId('correct-answer-value')).toHaveTextContent(
          String(correctAns),
        )
      } else {
        expect(screen.getByText('Benar! +1 poin')).toBeInTheDocument()
      }

      expect(screen.getByText(`Skor: ${expectedScore}`)).toBeInTheDocument()
      expect(screen.getByRole('progressbar')).toHaveAttribute(
        'aria-valuenow',
        String(i + 1),
      )

      await user.click(screen.getByRole('button', { name: /Lanjut/i }))
      if (i < 9) {
        await screen.findByText(`Soal ${i + 2} dari 10`)
      }
    }

    // Result screen
    expect(
      await screen.findByRole('heading', { name: /Petualangan Selesai!/i }),
    ).toBeInTheDocument()
    expect(screen.getByTestId('result-score')).toHaveTextContent('9/10')
    expect(screen.getByTestId('result-percentage')).toHaveTextContent('(90%)')
    expect(screen.getByTestId('result-correct')).toHaveTextContent('9')
    expect(screen.getByTestId('result-incorrect')).toHaveTextContent('1')

    // Play again resets score and progress
    await user.click(screen.getByRole('button', { name: /Main Lagi/i }))
    expect(screen.getByText('Soal 1 dari 10')).toBeInTheDocument()
    expect(screen.getByText('Skor: 0')).toBeInTheDocument()
    expect(screen.getByRole('progressbar')).toHaveAttribute('aria-valuenow', '0')

    // Return to home
    await user.click(screen.getByRole('button', { name: /Kembali ke beranda/i }))
    expect(
      await screen.findByRole('heading', { name: /Math Adventure/i }),
    ).toBeInTheDocument()
  })
})
