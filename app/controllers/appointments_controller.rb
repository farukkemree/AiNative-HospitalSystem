class AppointmentsController < ApplicationController
  before_action :set_appointment, only: %i[ show update destroy ]

  # Tüm randevuları listele
  def index
    @appointments = Appointment.order(created_at: :desc)
    render json: @appointments
  end

  # Tek randevu (şimdilik çok kullanmayacağız)
  def show
    render json: @appointment
  end

  # Yeni randevu oluştur
  def create
    @appointment = Appointment.new(appointment_params)

    if @appointment.save
      render json: @appointment, status: :created
    else
      render json: @appointment.errors, status: :unprocessable_entity
    end
  end

  # Şimdilik update/destroy kullanmıyoruz ama dursun
  def update
    if @appointment.update(appointment_params)
      render json: @appointment
    else
      render json: @appointment.errors, status: :unprocessable_entity
    end
  end

  def destroy
    @appointment.destroy!
    head :no_content
  end

  private

    def set_appointment
      @appointment = Appointment.find(params[:id])
    end

    def appointment_params
      params
        .require(:appointment)
        .permit(:first_name, :last_name, :tc, :doctor)
    end
end
