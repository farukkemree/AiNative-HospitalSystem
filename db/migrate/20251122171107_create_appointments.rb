class CreateAppointments < ActiveRecord::Migration[8.0]
  def change
    create_table :appointments do |t|
      t.string :first_name
      t.string :last_name
      t.string :tc
      t.string :doctor

      t.timestamps
    end
  end
end
