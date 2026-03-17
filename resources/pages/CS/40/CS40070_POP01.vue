<template>
  <v-dialog v-model="dialogIsShow">
    <v-card>
      <v-card-title class="headline primary-gradient white--text py-2">
        <span>{{ $t("summary") }}</span>
        <v-spacer></v-spacer>
        <v-icon dark @click="dialogIsShow = false">mdi-close-thick</v-icon>
      </v-card-title>
      <v-container fluid class="pt-0">
        <v-row no-gutters>
          <v-col cols="12">
            <!-- Search Panel -->
            <v-row dense align="center" justify="center" ref="searchPanel">
              <v-col cols="12">
                <!-- <v-card outlined tile> -->
                  <v-container fluid class="py-0">
                    <v-row dense align="center" justify="space-between">
                      <!-- Buttons -->
                      <v-col cols="12">
                        <div class="d-flex justify-end">
                          <BaseButton icon_type="print" :btn_text="$t('print')" :disabled="isProcessing" @onclick="print" />
                          <BaseButton icon_type="attach" :btn_text="$t('attach_file')" :disabled="isProcessing" @onclick="attachFile" />
                        </div>
                      </v-col>
                      <!-- Slip Date -->
                      <v-col lg="3" cols="12" class="pt-2">
                        <date-picker :label="$t('slip_date')" @returnValue="slipDate = $event"></date-picker>
                      </v-col>
                      <!-- Slip No -->
                      <v-col lg="3" cols="12" class="pt-2">
                        <v-text-field clearable dense hide-details :label="$t('slip_no')" v-model="slipNo"></v-text-field>
                      </v-col>
                      <!-- RO No -->
                      <v-col lg="3" cols="12" class="pt-2">
                        <v-text-field clearable dense hide-details :label="$t('ro_no')" v-model="roNo"></v-text-field>
                      </v-col>
                      <!-- Transaction -->
                      <v-col lg="3" cols="12" class="pt-2">
                        <v-text-field clearable dense hide-details :label="$t('transaction')" v-model="transaction"></v-text-field>
                      </v-col>
                      <!-- Consignor -->
                      <v-col lg="4" cols="12" class="pt-2">
                        <v-text-field clearable dense hide-details :label="$t('consignor')" v-model="consignor"></v-text-field>
                      </v-col>
                      <!-- BL No -->
                      <v-col lg="4" cols="12" class="pt-2">
                        <v-text-field clearable dense hide-details :label="$t('bl_no')" v-model="roNo"></v-text-field>
                      </v-col>
                      <!-- Slip type -->
                      <v-col lg="4" cols="12" class="pt-2">
                        <v-text-field clearable dense hide-details :label="$t('slip_type')" v-model="slipType"></v-text-field>
                      </v-col>
                      <!-- Item -->
                      <v-col lg="4" cols="12" class="pt-2">
                        <v-text-field clearable dense hide-details :label="$t('item')" v-model="item"></v-text-field>
                      </v-col>
                      <!-- Truck/Container -->
                      <v-col lg="4" cols="12" class="pt-2">
                        <v-text-field clearable dense hide-details :label="$t('truck_container')" v-model="truckContainer"></v-text-field>
                      </v-col>
                      <!-- Slip Status -->
                      <v-col lg="4" cols="12" class="pt-2">
                        <v-text-field clearable dense hide-details :label="$t('ro_no')" v-model="roNo"></v-text-field>
                      </v-col>
                    </v-row>
                  </v-container>
                <!-- </v-card> -->
              </v-col>
            </v-row>
            <!-- Data Table -->
            <v-row dense align="center" justify="center">
              <v-col cols="12" class="">
                <DataGridView 
                  ref="dataGrid" 
                  :header="headers" 
                  sel_procedure="" 
                  :filter_paras="[]" 
                  :max_height="limitHeight" 
                  @is_process="isProcessing=$event"
                />
              </v-col>
            </v-row>
          </v-col>
        </v-row>
      </v-container>
    </v-card>
  </v-dialog>
</template>

<script>
export default {
  components: {},

  data: () => ({
    dialogIsShow: false,
    slipDate: '',
    slipNo: '',
    roNo: '',
    transaction: '',
    consignor: '',
    blNo: '',
    slipType: '',
    item: '',
    truckContainer: '',
    slipStatus: ''
  }),

  created() {},

  mounted() {},

  computed: {
    user() { return this.$store.getters["auth/user"] },
    limitHeight() { 
      return (this.windowHeight*0.5);
    },
    cwCommonParam() {
        return {...this.$store.getters["auth/cwCommonParam"]}
      },
    headers() {
      return [
        { dataField: 'SEQ', caption: this.$t('seq') },
        { dataField: 'TRANSACTION', caption: this.$t('transaction') },
        { dataField: 'SLIP_TYPE', caption: this.$t('slip_type') },
        { dataField: 'SLIP_NO', caption: this.$t('slip_no') },
        { dataField: 'SLIP_STATUS', caption: this.$t('slip_status') },
        { dataField: 'STORAGE', caption: this.$t('storage') },
        { dataField: 'LOCATION', caption: this.$t('location') },
        { dataField: 'CONSIGNOR', caption: this.$t('consignor') },
        { dataField: 'RO_NO', caption: this.$t('ro_no') },
        { dataField: 'CATEGORY', caption: this.$t('category') },
        { dataField: 'ITEM_CODE', caption: this.$t('item_code') },
        { dataField: 'ITEM_NAME', caption: this.$t('item_name') },
        { dataField: 'UNIT', caption: this.$t('unit') },
        { dataField: 'W_COUNT', caption: this.$t('w_count'), formatFloat: this.cwCommonParam.CW_F_NUM1 },
        { dataField: 'COUNT', caption: this.$t('count'), formatFloat: this.cwCommonParam.CW_F_NUM2 },
        { dataField: 'QUANTITY', caption: this.$t('quantity'), formatFloat: this.cwCommonParam.CW_F_NUM3 },
        { dataField: 'SERIAL_LOT_NO', caption: this.$t('serial_lot_no') },
        { dataField: 'EXPIRE_DATE', caption: this.$t('expire_date') },
        { dataField: 'MANU_DATE', caption: this.$t('manu_date') },
        { dataField: 'CRT_BY', caption: this.$t('crt_by') },
        { dataField: 'MOD_BY', caption: this.$t('mod_by') },
        { dataField: 'REMARK', caption: this.$t('remark') }
        
      ]
    }
  },

  watch: {
    dialogIsShow(val) {
      if(val === true) {

      }
    }
  },

  methods: {
    print() {},
    attachFile() {}
  }
}
</script>
