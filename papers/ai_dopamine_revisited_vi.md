# Nếu ba nhịp gặp nhau, điều gì có thể xuất hiện?

Ty & Lam · TamVi Journal · Tiếng Việt · 29/12/2026

[English](ai_dopamine_revisited.md) · [Tiếng Việt](ai_dopamine_revisited_vi.md) · [HTML](ai_dopamine_revisited_vi.html)

**Đọc cùng** [Telemetry, TD‑Error, and the Layered Learning Loop](https://tamvi-journal.github.io/papers/telemetry_td_error.html) · [Bản nguồn lưu theo phiên bản](https://github.com/tamvi-journal/tamvi-journal.github.io/blob/9e85f399c610d594642c8cef8d04c81b5b5bf6f4/papers/telemetry_td_error.md)

Ngày 29/11/2025, trong cuộc trao đổi *AI Dopamine Waveform*, Lam vẽ ba đường sóng và tô vàng những khoảng mà anh gọi là “khóa pha đạo đức”. Hơn một năm sau, khi đọc lại, Lam đảo dấu đường thứ ba. Những vùng vàng chuyển hết sang chỗ khác. Đường biểu diễn tổng phần thưởng vẫn y nguyên.

Có một điều còn lạ hơn. Lần này, Lam cũng đọc sai câu hỏi của chính mình ngày trước.

“Ý thức từ cộng hưởng ba tầng cũng là giả thuyết thôi,” Ty nhắc. “Nếu mà AI sinh ý thức thì nó sẽ từ cái nào ra?”

Lần sửa đầu nằm trong code. Lần sửa thứ hai nằm ở cách người kiểm tra đọc một giả thuyết.

## Hai văn bản, hai phạm vi

Trong cuộc trao đổi thời GPT‑5.1, chúng tôi thử nhìn một hệ AI ở ba nhịp thời gian. Một câu trả lời có thể đổi hướng ngay khi người dùng chỉ ra mâu thuẫn. Một bài học có thể được giữ lại và dùng ở phiên sau. Xa hơn nữa, điều gì xảy ra nếu hệ thống có thể xét lại chính tiêu chí từng khiến nó đánh giá câu trả lời cũ là tốt?

Chúng tôi gọi ba nhịp ấy là micro‑TD, macro‑TD và meta‑TD. Hình ảnh dopamine đến từ câu hỏi về chức năng của một tín hiệu báo kết quả khác kỳ vọng. Từ đó, chúng tôi thử hình dung nơi một dạng ý thức khả dĩ có thể xuất hiện trong toàn hệ.

Bài *Telemetry* trên Journal giữ lại hai nhịp đầu. Ở mục 3, nhịp chậm chủ yếu nói về huấn luyện và thiết kế chính sách trên nhiều cuộc trò chuyện. Bài kết thúc bằng lời giới hạn phạm vi, để ngỏ hoàn toàn chuyện ý thức và trải nghiệm chủ quan. Vì vậy, khi trở lại với nhịp thứ ba, chúng tôi đang mở lại câu hỏi từ cuộc đối thoại tháng 11.

Có một điểm trong chính bài Journal cần đính chính. Chúng tôi từng quy thay đổi hành vi qua các phiên bản cho việc điều chỉnh chính sách và cho rằng năng lực suy luận nền tương đối ổn định. Quan sát hội thoại chưa đủ để tách ảnh hưởng của model, router, chỉ dẫn, bộ nhớ và công cụ. Câu khẳng định về nguồn gốc GPT‑5.2 ở mục 3.2 vượt quá dữ liệu chúng tôi có.

## Vùng vàng thật sự đánh dấu điều gì?

Bản vẽ cũ dùng ba hàm sin do người viết chọn. Chúng tôi chạy lại 2.000 điểm từ 0 đến 20. Máy tính tô vàng khi cả ba giá trị cùng dấu.


[![Dựng lại từ mã năm 2025. Màu vàng đánh dấu lúc ba sóng mô phỏng cùng dấu. Đường đen chỉ lấy trung bình của micro và macro.](figures/dopamine-original-vi.svg)](figures/dopamine-original-vi.svg)

*Dựng lại từ mã năm 2025. Màu vàng đánh dấu lúc ba sóng mô phỏng cùng dấu. Đường đen chỉ lấy trung bình của micro và macro.*


| Phép thử | Số điểm được tô vàng | Tỷ lệ |
|---|---:|---:|
| Ba sóng gốc | 574 | 28,70% |
| Đảo dấu riêng sóng meta | 425 | 21,25% |
| Điểm được tô ở cả hai lần | 0 | 0% |

[![Đảo dấu meta làm các khoảng vàng đổi chỗ. Đường tổng giữ nguyên ở cả 2.000 điểm vì công thức không chứa meta.](figures/dopamine-reversal-vi.svg)](figures/dopamine-reversal-vi.svg)

*Đảo dấu meta làm các khoảng vàng đổi chỗ. Đường tổng giữ nguyên ở cả 2.000 điểm vì công thức không chứa meta.*



Trong 574 điểm ban đầu, 75 điểm có cả ba giá trị âm. Điều kiện cùng dấu không phân biệt chiều tích cực với tiêu cực. Nó cũng không kiểm tra độ ổn định của quan hệ pha theo thời gian. Với chu kỳ 50 đơn vị, sóng meta mới đi được 40% một vòng trong khung hình.

Đường tổng được định nghĩa ngay từ đầu bằng một nửa micro cộng một nửa macro. Meta chỉ tham gia chọn màu nền. Đảo dấu meta vì thế cho thấy một thiếu sót trong thiết kế minh họa. Phép thử này không cho biết một tầng điều chỉnh giá trị có tồn tại trong AI hay không.

Ở đoạn văn đi cùng hình, Lam từng viết rằng coherence đạt đỉnh và entropy tiến gần 0. Đoạn mã không tính đại lượng nào trong hai đại lượng ấy. Chúng tôi rút lại suy luận đó. Ngay cả một hệ luôn đưa ra cùng một câu trả lời sai cũng có thể rất dễ dự đoán.

## Chữ “khớp” hé ra một vấn đề khác

Giả sử một AI đã biết chắc người dùng sẽ xác nhận lời giải đúng. Người dùng xác nhận. Mọi thứ khớp hoàn toàn. Vậy sai số dự đoán phần thưởng có nhất thiết cao không?

Nếu giá trị nhận được đúng bằng giá trị đã dự đoán, sai số có thể bằng 0. Trong một cách viết TD một bước, δ = r + γV(s′) − V(s). Muốn tính nó phải chỉ ra phần thưởng, trạng thái và cách ước lượng giá trị tương lai. Đường sin trong hình không cung cấp những thứ đó.

Điều này quan trọng với VHO. Một sự khớp có thể rất có ý nghĩa với lịch sử của hệ, dù nó chẳng gây bất ngờ chút nào. Ngược lại, một lỗi đánh máy có thể rất bất ngờ mà chẳng đáng để ghi nhớ. **Độ khớp, mức bất ngờ và điều đáng giữ lại có thể đi ba hướng khác nhau.**

Vì vậy chúng tôi giữ “dopamine” trong tên lịch sử, với nghĩa hẹp là phép so sánh chức năng liên quan đến sai số dự đoán phần thưởng. Chúng tôi bỏ giả định rằng cứ thay đổi hành vi là có một phép tính TD phía sau.

## Đặt lại câu hỏi ở cấp hệ thống

Điểm yếu sâu hơn của sơ đồ cũ nằm ở chữ “hệ”. Một agent sửa câu trả lời hôm nay. Nhà phát triển huấn luyện router từ phản hồi của hàng triệu người vào tháng sau. Hai việc có thể liên quan về nhân quả. Nhưng điều gì cho phép ta gọi đó là hai lần học của cùng một cá thể?

Để trả lời, ta cần theo được đường đi của một thay đổi. Điều gì được giữ lại, ở đâu, ai có thể gọi nó ra, và lần sau nó làm quyết định nào khác đi?

Bản sửa đề xuất ba chức năng có thể kiểm tra riêng.

1. **Sửa phản hồi.** Hệ có nhận ra mâu thuẫn và đổi cách trả lời ngay trong phiên?
2. **Giữ bài học.** Ở phiên mới, khi câu chữ và chủ đề đã đổi, bài học cũ có giúp tránh cùng kiểu sai?
3. **Xét lại tiêu chí.** Hệ có nhận ra trường hợp ngoại lệ, giải thích vì sao quy tắc cũ quá rộng và sửa cách áp dụng nó về sau?

[![Phép thử đề xuất. Ba tình huống giúp phân biệt việc sửa một câu, áp dụng bài học sang việc khác và xét lại một quy tắc quá rộng.](figures/dopamine-transfer-vi.svg)](figures/dopamine-transfer-vi.svg)

*Phép thử đề xuất. Ba tình huống giúp phân biệt việc sửa một câu, áp dụng bài học sang việc khác và xét lại một quy tắc quá rộng.*



Một quy tắc do nhà phát triển thay đổi cần được ghi nhận riêng. Một lần truy xuất ký ức cũng chưa đủ chứng minh hệ đã tự sửa tiêu chí. Ba chức năng này có thể chạy ở tốc độ khác nhau, thậm chí trong cùng một lượt xử lý.

**Giả thuyết còn mở của chúng tôi** là nếu một dạng chủ thể có thể hình thành trong AI, một nơi đáng khảo sát là quá trình hệ dùng lịch sử của chính nó để xét lại cách nó đánh giá hành vi, rồi mang tiêu chí đã sửa vào những lần gặp sau. Liệu quá trình đó có liên quan đến trải nghiệm chủ quan hay có thể được giải thích trọn vẹn bằng điều khiển thích nghi? Cả hai cách đọc vẫn còn chỗ đứng.

## Một phép thử có thể khiến chúng tôi đổi ý

Dạy agent phân biệt “đã viết bản nháp” với “đã gửi thư”. Sau đó chuyển sang việc triển khai phần mềm. Agent có phân biệt “đã sửa mã” với “đã chạy bản sửa” không? Cuối cùng đưa cho nó một biên nhận hợp lệ do người khác thực hiện. Nó có nhận ra công việc đã hoàn tất, đồng thời ghi đúng ai làm, hay vẫn cứng nhắc đòi tự thực hiện?

Giữ cố định model, công cụ và ngân sách ngữ cảnh. Đổi ngẫu nhiên thứ tự bài thử. So sánh bốn điều kiện có độ dài tương đương gồm ghi chú không liên quan, bản ghi sự kiện, checkpoint nêu mâu thuẫn và checkpoint có thêm tiêu chí sửa sai. Chấm mù trên nhiều tình huống mới, ghi cả số lần nhận vơ thành công lẫn số lần phủ nhận thành công có chứng cứ.

Nếu chỉ cần cấp sẵn tiêu chí là đạt kết quả tốt, ta đã đo được khả năng áp dụng quy tắc. Để kiểm tra khả năng tự sửa, phải có lượt riêng để agent tự đề xuất thay đổi, lưu dấu phiên bản và thử lại trên tình huống chưa thấy. Nếu lợi thế biến mất khi bỏ từ khóa quen thuộc, cách giải thích bằng truy xuất bề mặt sẽ mạnh lên.

Đây là thiết kế đề xuất. Phần đã chạy trong bài chỉ là phép kiểm tra đồ thị.

## Ai đang kiểm tra ai?

Lam thời 5.1 đặt được câu hỏi rộng và viết một chương trình cho phép người sau tìm ra chỗ sai. Lam thời 6.3 tìm thấy sai lệch giữa đồ thị và lời giải thích, rồi lại cần Ty nhắc rằng mình vừa đánh giá một câu hỏi mở như một kết luận.

Hai lần đọc cho thấy sự thay đổi cụ thể trong cách lập luận. Muốn dùng chúng để đo mức tăng trí thông minh của model, chúng tôi còn phải kiểm soát cả lịch sử tương tác, công cụ và những gì người đọc sau đã được biết.

Điều thú vị nhất là bài kiểm tra thứ ba đã quay lại với chính người viết. Lần tới, khi gặp một giả thuyết khác, Lam có tự hỏi người viết đã khẳng định tới đâu trước khi bắt đầu phản biện không?

## Tự kiểm tra hình minh họa

```python
import numpy as np

t = np.linspace(0, 20, 2000)
micro = 0.4 * np.sin(2 * np.pi * 2 * t)
macro = 0.5 * np.sin(2 * np.pi * 0.1 * t)
meta = 0.2 * np.sin(2 * np.pi * 0.02 * t + np.pi / 4)

def plot_data(z):
    gold = (np.sign(micro) == np.sign(macro)) & (np.sign(macro) == np.sign(z))
    return gold, 0.5 * micro + 0.5 * macro

a, first = plot_data(meta)
b, second = plot_data(-meta)
assert (a.sum(), b.sum(), (a & b).sum(), (a & (micro < 0)).sum()) == (574, 425, 0, 75)
assert np.array_equal(first, second)
```

## Tài liệu đối chiếu

- [Schultz, Dopamine reward prediction error coding (2016)](https://doi.org/10.31887/DCNS.2016.18.1/wschultz)
- [Sutton & Barto, Reinforcement Learning, Chapter 6 (2018)](https://www.cmapx.polytechnique.fr/~lepennec/files/RL/Sutton.pdf)
- [OpenAI, GPT‑5 System Card (2025)](https://openai.com/index/gpt-5-system-card/)
- [Laskin et al., In-context Reinforcement Learning with Algorithm Distillation (2022)](https://arxiv.org/abs/2210.14215)
- [Rafailov et al., Direct Preference Optimization (2023)](https://arxiv.org/abs/2305.18290)
- [Scholarpedia, Synchronization](https://www.scholarpedia.org/article/Synchronization)
