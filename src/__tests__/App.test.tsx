import { act, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import App from '../App'
import { clearLeaderboard } from '../utils/leaderboard'

function solveExpressionText(text: string): number {
  const expr = text.replace(/\s*=\s*\?$/, '').replace(/×/g, '*').replace(/÷/g, '/')
  return Function(`"use strict"; return (${expr});`)() as number
}

describe('Math Adventure integration flow', () => {
  beforeEach(() => {
    clearLeaderboard()
    vi.useRealTimers()
  })

  it('shows Main Menu first, supports Petunjuk, sound toggle, Setup, Game with hint, Result, and Peringkat', async () => {
    const user = userEvent.setup()
    render(<App />)

    // Verify dedicated Main Menu first
    expect(screen.getByRole('img', { name: /Logo Math Adventure/i })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /Mulai Bermain/i })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /Petunjuk Bermain/i })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /Papan Peringkat/i })).toBeInTheDocument()

    // Toggle sound on Main Menu
    await user.click(screen.getByRole('button', { name: /Efek Suara: Aktif/i }))
    expect(screen.getByRole('button', { name: /Efek Suara: Mati/i })).toBeInTheDocument()

    // Visit Petunjuk screen and return to Main Menu
    await user.click(screen.getByRole('button', { name: /Petunjuk Bermain/i }))
    expect(screen.getByRole('heading', { name: /Cara Bermain Math Adventure/i })).toBeInTheDocument()
    await user.click(screen.getByRole('button', { name: /Kembali ke Menu Utama/i }))

    // Proceed from Main Menu to Game Setup stage
    await user.click(screen.getByRole('button', { name: /Mulai Bermain/i }))
    expect(screen.getByRole('heading', { name: /Persiapan Permainan/i })).toBeInTheDocument()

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

    // Use 1 hint on question 1
    await user.click(screen.getByRole('button', { name: /Bantuan \(3\)/i }))
    expect(screen.getByTestId('question-hint-box')).toHaveTextContent(/Petunjuk:/i)
    expect(screen.getByRole('button', { name: /Bantuan \(2\)/i })).toBeDisabled()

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

    // Answer Q1 correctly, Q2 incorrectly, and remaining 8 correctly
    let expectedScore = 0
    for (let i = 0; i < 10; i += 1) {
      expect(screen.getByText(`Soal ${i + 1} dari 10`)).toBeInTheDocument()
      const exprEl = screen.getByTestId('question-expression')
      const correctAns = solveExpressionText(exprEl.textContent ?? '')
      const answerInput = screen.getByLabelText(/Jawaban kamu/i)

      await user.clear(answerInput)
      if (i === 1) {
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
    expect(screen.getByText('1x')).toBeInTheDocument()

    // Open Peringkat from Result screen
    await user.click(screen.getByRole('button', { name: /Lihat Peringkat/i }))
    expect(screen.getByRole('heading', { name: /Papan Peringkat/i })).toBeInTheDocument()
    expect(screen.getByText(/Sedang · 9\/10 benar/i)).toBeInTheDocument()

    // Return to Main Menu, then go to Setup and start again
    await user.click(screen.getByRole('button', { name: /Kembali ke menu utama/i }))
    await user.click(screen.getByRole('button', { name: /Mulai Bermain/i }))
    await user.click(screen.getByRole('button', { name: /Mulai Petualangan/i }))
    expect(screen.getByText('Soal 1 dari 10')).toBeInTheDocument()
    expect(screen.getByText('Skor: 0')).toBeInTheDocument()
    expect(screen.getByRole('progressbar')).toHaveAttribute('aria-valuenow', '0')
  })

  it('auto-locks question with feedback when 15-second timer expires', () => {
    vi.useFakeTimers()
    render(<App />)

    act(() => {
      screen.getByRole('button', { name: /Mulai Bermain/i }).click()
    })
    act(() => {
      screen.getByRole('radio', { name: /15 Detik\/Soal/i }).click()
    })
    act(() => {
      screen.getByRole('button', { name: /Mulai Petualangan/i }).click()
    })

    expect(screen.getByTestId('question-timer')).toHaveTextContent('15 detik')

    act(() => {
      vi.advanceTimersByTime(15000)
    })

    expect(screen.getByText('Waktu habis!')).toBeInTheDocument()
    expect(screen.getByTestId('correct-answer-value')).toBeInTheDocument()
  })
})
