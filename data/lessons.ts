
import type { Lesson } from '../types';

export const lessons: Lesson[] = [
  {
    id: 8,
    title: 'Bài 8: Dinh dưỡng và tiêu hoá ở động vật',
    sections: {
      concept: {
        title: 'Khái niệm chính',
        content: [
          '**Dinh dưỡng:** Là quá trình thu nhận, biến đổi và sử dụng chất dinh dưỡng để duy trì sự sống. Gồm các giai đoạn: lấy thức ăn, tiêu hoá, hấp thụ, đồng hoá và thải bã.',
          '**Tiêu hoá:** Là quá trình biến đổi các chất dinh dưỡng phức tạp trong thức ăn thành các chất đơn giản mà cơ thể có thể hấp thụ được. Gồm tiêu hoá cơ học (nghiền nhỏ thức ăn) và tiêu hoá hoá học (dùng enzyme phân giải).',
          '**Tiêu hoá nội bào:** Tiêu hoá thức ăn bên trong tế bào, thường gặp ở động vật đơn bào. Thức ăn được chứa trong không bào tiêu hoá, lysosome sẽ tiết enzyme vào để phân giải.',
          '**Tiêu hoá ngoại bào:** Tiêu hoá thức ăn bên ngoài tế bào, trong túi hoặc ống tiêu hoá. Thức ăn được biến đổi thành chất dinh dưỡng rồi mới được hấp thụ vào tế bào.'
        ]
      },
      mechanism: {
        title: 'Cơ chế/Diễn biến',
        content: [
          '**Các hình thức lấy thức ăn:** Động vật có các hình thức lấy thức ăn đa dạng: **ăn lọc** (trai, sò), **ăn hút** (muỗi, ong), và **ăn thức ăn rắn** với kích thước khác nhau (trâu, bò, hổ).',
          '**Tiêu hoá trong túi tiêu hoá (Ruột khoang):** Thức ăn được đưa vào túi, các tế bào tuyến trên thành túi tiết enzyme tiêu hoá ngoại bào. Sau đó, các mẩu thức ăn nhỏ được các tế bào khác thực bào và tiếp tục tiêu hoá nội bào.',
          '**Tiêu hoá trong ống tiêu hoá (Người):** Quá trình diễn ra theo một chiều, thức ăn đi qua các cơ quan chuyên hoá: **Miệng** (tiêu hoá cơ học và hoá học - enzyme amylase), **Dạ dày** (tiêu hoá cơ học và hoá học - enzyme pepsin trong môi trường acid), **Ruột non** (tiêu hoá hoàn toàn carbohydrate, protein, lipid nhờ enzyme từ tuỵ, ruột và dịch mật), **Ruột già** (hấp thụ lại nước và thải phân).',
          '**Hấp thụ chất dinh dưỡng:** Diễn ra chủ yếu ở ruột non. Bề mặt ruột non có nhiều nếp gấp, lông ruột và vi nhung mao làm tăng diện tích hấp thụ lên hàng trăm lần. Các chất dinh dưỡng được hấp thụ qua thành ruột vào máu và bạch huyết.'
        ]
      },
      application: {
        title: 'Ý nghĩa/Thực tiễn',
        content: [
          'Dinh dưỡng cung cấp năng lượng cho mọi hoạt động sống và cung cấp nguyên liệu để xây dựng, sửa chữa các tế bào, mô của cơ thể.',
          'Việc hiểu rõ quá trình tiêu hoá giúp xây dựng một chế độ ăn uống khoa học, cân đối, cung cấp đủ năng lượng và các chất dinh dưỡng cần thiết.',
          'Chế độ ăn uống không hợp lí có thể dẫn đến các bệnh như suy dinh dưỡng, béo phì, tiểu đường, bệnh về tim mạch. Cần ăn đa dạng thực phẩm, đủ bữa, uống đủ nước và hạn chế thức ăn nhanh, đồ ngọt.'
        ]
      }
    }
  },
  {
    id: 9,
    title: 'Bài 9: Hô hấp ở động vật',
    sections: {
      concept: {
        title: 'Khái niệm chính',
        content: [
          '**Hô hấp:** Là tập hợp các quá trình giúp cơ thể lấy O₂ từ môi trường ngoài vào để oxy hoá các chất trong tế bào và giải phóng năng lượng (ATP), đồng thời thải CO₂ ra ngoài.',
          '**Bề mặt trao đổi khí:** Là bộ phận cho O₂ và CO₂ khuếch tán qua. Đặc điểm của bề mặt trao đổi khí hiệu quả: (1) Diện tích bề mặt lớn. (2) Mỏng và ẩm ướt. (3) Có nhiều mao mạch máu. (4) Có sự lưu thông khí.'
        ]
      },
      mechanism: {
        title: 'Cơ chế/Diễn biến',
        content: [
          '**Hô hấp qua bề mặt cơ thể:** Toàn bộ bề mặt cơ thể được dùng để trao đổi khí. Gặp ở động vật đơn bào, ruột khoang, giun dẹp, giun tròn. Yêu cầu môi trường sống ẩm ướt.',
          '**Hô hấp bằng hệ thống ống khí:** Các ống khí phân nhánh khắp cơ thể, đưa khí đến tận tế bào. Gặp ở côn trùng. Khí O₂ và CO₂ đi ra vào qua các lỗ thở.',
          '**Hô hấp bằng mang:** Mang là cơ quan chuyên hoá để trao đổi khí trong môi trường nước. Gặp ở cá, thân mềm, chân khớp sống dưới nước. Ở cá, cơ chế dòng chảy song song và ngược chiều giữa nước và máu giúp tối ưu hoá lượng O₂ lấy được.',
          '**Hô hấp bằng phổi:** Phổi là cơ quan trao đổi khí ở động vật sống trên cạn. Cấu tạo gồm nhiều phế nang làm tăng diện tích bề mặt. Hoạt động hít vào, thở ra được thực hiện nhờ các cơ hô hấp, làm thay đổi thể tích lồng ngực.'
        ]
      },
      application: {
        title: 'Ý nghĩa/Thực tiễn',
        content: [
          'Hô hấp cung cấp năng lượng (ATP) cho tất cả các hoạt động sống của cơ thể như vận động, sinh trưởng, sinh sản.',
          'Ô nhiễm không khí và khói thuốc lá là những tác nhân hàng đầu gây ra các bệnh về đường hô hấp như viêm phế quản, hen suyễn, ung thư phổi. Cần bảo vệ môi trường không khí và không hút thuốc lá.',
          'Luyện tập thể dục, thể thao đúng cách và đều đặn giúp hệ hô hấp khoẻ mạnh, tăng dung tích sống của phổi, giúp cơ thể dẻo dai hơn.'
        ]
      }
    }
  },
  {
    id: 10,
    title: 'Bài 10: Tuần hoàn ở động vật',
    sections: {
      concept: {
        title: 'Khái niệm chính',
        content: [
          '**Hệ tuần hoàn:** Có chức năng vận chuyển các chất dinh dưỡng, O₂, hormone đến các tế bào và mang các chất thải, CO₂ từ tế bào đến các cơ quan bài tiết. Bao gồm: dịch tuần hoàn (máu hoặc hỗn hợp máu - dịch mô), tim và hệ thống mạch máu.',
          '**Hệ tuần hoàn hở:** Máu được tim bơm vào động mạch và sau đó tràn vào khoang cơ thể, tiếp xúc trực tiếp với tế bào. Tốc độ máu chảy chậm, áp lực thấp. Gặp ở thân mềm, chân khớp.',
          '**Hệ tuần hoàn kín:** Máu được tim bơm đi và lưu thông liên tục trong một mạng lưới mạch máu kín. Máu trao đổi chất với tế bào qua thành mao mạch. Tốc độ máu chảy nhanh, áp lực cao hơn. Gặp ở giun đốt, mực ống và động vật có xương sống.',
          '**Hệ tuần hoàn đơn và kép:** **Tuần hoàn đơn** (ở cá) có một vòng tuần hoàn, máu chỉ đi qua tim một lần. **Tuần hoàn kép** (ở lưỡng cư, bò sát, chim, thú) có hai vòng tuần hoàn (vòng tuần hoàn phổi và vòng tuần hoàn hệ thống), máu đi qua tim hai lần.'
        ]
      },
      mechanism: {
        title: 'Cơ chế/Diễn biến',
        content: [
          '**Hoạt động của tim (ở người):** Tim có 4 ngăn, hoạt động theo chu kì và có tính tự động. Một chu kì tim gồm 3 pha: pha nhĩ co, pha thất co, và pha dãn chung. Hệ dẫn truyền tim (nút xoang nhĩ, nút nhĩ thất, bó His, mạng Purkinje) điều khiển nhịp co của tim.',
          '**Hoạt động của hệ mạch:** Gồm động mạch, mao mạch và tĩnh mạch. **Huyết áp** là áp lực của máu lên thành mạch, đạt cực đại khi tâm thất co (huyết áp tâm thu) và cực tiểu khi tâm thất dãn (huyết áp tâm trương). **Vận tốc máu** thay đổi trong hệ mạch, chậm nhất ở mao mạch để có đủ thời gian trao đổi chất.',
          '**Điều hoà tim mạch:** Hoạt động tim mạch được điều hoà bởi cơ chế thần kinh (hệ thần kinh giao cảm và đối giao cảm) và cơ chế thể dịch (các hormone như adrenaline).'
        ]
      },
      application: {
        title: 'Ý nghĩa/Thực tiễn',
        content: [
          'Hệ tuần hoàn đảm bảo sự thống nhất hoạt động trong cơ thể, đáp ứng nhu cầu trao đổi chất luôn thay đổi.',
          'Lối sống không lành mạnh (ít vận động, ăn nhiều chất béo, stress) là nguyên nhân chính gây ra các bệnh tim mạch như cao huyết áp, xơ vữa động mạch, nhồi máu cơ tim.',
          'Luyện tập thể dục thể thao thường xuyên, có chế độ ăn uống hợp lí, giữ tinh thần thoải mái là những biện pháp hiệu quả để phòng chống các bệnh về hệ tuần hoàn.'
        ]
      }
    }
  }
];
