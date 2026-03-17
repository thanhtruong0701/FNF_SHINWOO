<template>
  <v-container fluid class="px-0 pt-2" v-resize="onResize">
    <v-card>
      <v-card-text>
        <v-row justify="end" class="mr-1">
          <BaseButton icon_type="search" :btn_text="$t('search')" :disabled="isProcessing"
            @onclick="searchMain" />
          <BaseButton icon_type="nut_tam" :btn_text="$t('nut_tam')" :disabled="isProcessing"
            @onclick="checkDetail" />
        </v-row>
      </v-card-text>
      <v-card-text>

        <v-row :disabled="isProcessing" class="mr-1">
          <v-col cols="12" sm="6" md="3" lg="3">
            <v-select :label="$t('company')" v-model="pCompanyPK" :items="lstCompany" item-text="TEXT"
              item-value="PK" persistent-hint dense hide-details class="pr-2"></v-select>
          </v-col>
          <v-col cols="12" sm="6" md="3" lg="3">
            <v-select :label="$t('biz_center')" v-model="pBizCenterPK" :items="lstBiz" item-text="TEXT"
              item-value="PK" persistent-hint dense hide-details class="pr-2"></v-select>
          </v-col>
        </v-row>
        <v-row class="mr-1" :disabled="isProcessing">
          <v-col cols="12" sm="6" md="6" lg="6">
            <v-text-field clearable dense hide-details :label="$t('ri_no')" v-model="fRINO" @keypress.enter="searchMain" ></v-text-field>
          </v-col>
          <v-col cols="12" sm="6" md="3" lg="3">
            <v-text-field clearable dense hide-details :label="$t('ro_no')" v-model="fRONO" @keypress.enter="searchMain" ></v-text-field>
          </v-col>
          <v-col cols="12" sm="6" md="3" lg="3">
            <v-text-field clearable dense hide-details :label="$t('bl_no')" v-model="fBLNO" @keypress.enter="searchMain" ></v-text-field>
          </v-col>
          <v-col cols="12" sm="6" md="3" lg="3">
            <DatePicker :defaultType="''" :label="$t('ro_date_from')" :inputValue="fRODateFrom"
              @returnValue="fRODateFrom = $event">
            </DatePicker>
          </v-col>
          <v-col cols="12" sm="6" md="3" lg="3">
            <DatePicker :defaultType="''" :label="$t('ro_date_to')" :inputValue="fRODateTo"
              @returnValue="fRODateTo = $event">
            </DatePicker>
          </v-col>
          <v-col cols="12" sm="6" md="3" lg="3">
            <v-text-field clearable dense hide-details :label="$t('consignor')" v-model="fConsignor" @keypress.enter="searchMain" >
            </v-text-field>
          </v-col>
          <v-col cols="12" sm="6" md="3" lg="3">
            <v-checkbox dense hide-details class="mt-0" true-value="Y" false-value="N" :label="$t('print_yn')"
              v-model="fPrintYN"></v-checkbox>

          </v-col>
          <v-col cols="12" sm="6" md="3" lg="3">
            <v-text-field clearable dense hide-details :label="$t('consignor')" v-model="fItem" @keypress.enter="searchMain" ></v-text-field>
          </v-col>
          <v-col cols="12" sm="6" md="3" lg="3">
            <v-select :label="$t('partner_type')" v-model="fPartnerType" :items="lstPartnerType" item-text="TEXT"
              item-value="PK" persistent-hint dense hide-details class="pr-2"></v-select>
          </v-col>
        </v-row>
      </v-card-text>
      <v-card-text>


        <DataGridView ref="grdStorage" 
        :header="[{  dataField: 'SEQ',  caption: this.$t('seq') , allowEditing: false },
                    {  dataField: 'STATUS',  caption: this.$t('status') , allowEditing: false },
                    {  dataField: 'RI_NO',  caption: this.$t('ri_no') , allowEditing: false},
                    {  dataField: 'RI_DATE',  caption: this.$t('ri_date') , allowEditing: false,  dataType: 'date'},
                    {  dataField: 'RO_NO',  caption: this.$t('ro_no') , allowEditing: false},
                    {  dataField: 'RO_DATE',  caption: this.$t('ro_date') , allowEditing: true, dataType: 'date'},
                    {  dataField: 'INCOMING_PLAN_DATE',  caption: this.$t('incoming_plan_date') , allowEditing: false,dataType: 'date'},
                    {  dataField: 'CONSIGNOR_CODE',  caption: this.$t('consignor_code') , allowEditing: false},
                    {  dataField: 'CONSIGNOR_NAME',  caption: this.$t('consignor_name') , allowEditing: false },
                    {  dataField: 'INCOMING_TPE',  caption: this.$t('incoming_tpe') , allowEditing: false },
                      {  dataField: 'BL_NO',  caption: this.$t('bl_no') , allowEditing: false },
                      {  dataField: 'ITEM_COUNT',  caption: this.$t('item_count') , allowEditing: false },
                      {  dataField: 'UNIT',  caption: this.$t('unit') , allowEditing: false},
                      {  dataField: 'W_COUNT',  caption: this.$t('w_count') , allowEditing: false, formatFloat: this.cwCommonParam.CW_F_NUM1 },
                      {  dataField: 'COUNT',  caption: this.$t('count') , allowEditing: false, formatFloat: this.cwCommonParam.CW_F_NUM2},
                      {  dataField: 'QTY',  caption: this.$t('qty') , allowEditing: false, formatFloat: this.cwCommonParam.CW_F_NUM1}
            ]"
          sel_procedure="CW_SEL_CS30090_1" :max_height="windowHeight * 0.5"
          :update_paras="['SEQ','STRG_ID','STRG_NAME','SQM','TEMPERATURE','ATT_1','ATT_2','ATT_3','ATT_4','DESCRIPTION','USE_YN','APPLY_FROM','APPLY_TO','TLG_IN_STORAGE_PK','TLG_IN_STORAGE_D_PK']"
          @is_process="isProcessing=$event">


        </DataGridView>

      </v-card-text>


    </v-card>


    <Modal ref="detailModal" width="1000px" title="HELLO">
      <div slot="header">


      </div>
      <div slot="body"> 
        <v-row class="mr-1">
          <v-col>
            <DataGridView ref="grdCaterogy" :header="[{  dataField: 'SEQ',  caption: this.$t('seq') , allowEditing: false },
                    {  dataField: 'CATEROGY',  caption: this.$t('category') , allowEditing: false }, 
                    {  dataField: 'ITEM_CODE',  caption: this.$t('item_code') , allowEditing: false }, 
                    {  dataField: 'ITEM_NAME',  caption: this.$t('item_name') , allowEditing: false},
                    {  dataField: 'UNIT',  caption: this.$t('unit') , allowEditing: false }, 
                    {  dataField: 'W_COUNT',  caption: this.$t('w_count') , allowEditing: false, formatFloat: this.cwCommonParam.CW_F_NUM1},
                    {  dataField: 'COUNT',  caption: this.$t('count') , allowEditing: false, formatFloat: this.cwCommonParam.CW_F_NUM2},
                    {  dataField: 'QTY',  caption: this.$t('qty') , allowEditing: false, formatFloat: this.cwCommonParam.CW_F_NUM3},
                    {  dataField: 'LOT_NO',  caption: this.$t('lot_no') , allowEditing: false},
                    {  dataField: 'EXPIRE_DATE',  caption: this.$t('expire_date') , allowEditing: false, dataType: 'date'},
                    {  dataField: 'MANU_DATE',  caption: this.$t('manu_date') , allowEditing: false, dataType: 'date'},
                    {  dataField: 'SIZE',  caption: this.$t('size') , allowEditing: false },
                   
                    {  dataField: 'REMARK',  caption: this.$t('remark') , allowEditing: true}]"
              sel_procedure="CW_SEL_CS30030_2" :max_height="windowHeight * 0.2" @is_process="isProcessing=$event" />
          </v-col>
        </v-row>
        <v-row justify="end" class="mr-1" style="margin-top: 10px ;">
          <BaseButton icon_type="search" :btn_text="$t('search')" :disabled="isProcessing"
            @onclick="searchLabel" />
          <BaseButton icon_type="print" :btn_text="$t('print')" :disabled="isProcessing" @onclick="printLabel" />
        </v-row>
        <v-row class="mr-1" >
          <v-col cols="12" sm="6" md="3" lg="3">
            <v-select :label="$t('storage_type')" v-model="pStorageTypePK" :items="lstStorageType"
              item-text="CODEDESC" item-value="CODEKEY" persistent-hint dense hide-details class="pr-2"></v-select>
          </v-col>
          <v-col cols="12" sm="6" md="3" lg="3">
            <v-text-field v-model="pLocation" clearable dense hide-details :label="$t('location')"
              :disabled="isProcessing"></v-text-field>
          </v-col>
          <v-col cols="12" sm="6" md="3" lg="3">
            <v-text-field v-model="pPalletNo" clearable dense hide-details :label="$t('pallet_no')"
              :disabled="isProcessing"></v-text-field>
          </v-col>
          <v-col cols="12" sm="6" md="3" lg="3">
            <v-text-field v-model="pLotNo" clearable dense hide-details :label="$t('serial_no_or_lot_no')"
              :disabled="isProcessing"></v-text-field>
          </v-col>
        </v-row>
        <v-row>
          <v-col>
            <DataGridView ref="grdRIMapping" :header="[{  dataField: 'SEQ',  caption: this.$t('seq') , allowEditing: false },
                    {  dataField: 'SELECT',  caption: this.$t('select') , allowEditing: false }, 
                    {  dataField: 'PRINT_YN',  caption: this.$t('print_yn') , allowEditing: false }, 
                    {  dataField: 'RI_NO',  caption: this.$t('ri_no') , allowEditing: false},
                    {  dataField: 'STORAGE_TYPE',  caption: this.$t('storage_type') , allowEditing: false },
                    {  dataField: 'LOCATION',  caption: this.$t('location') , allowEditing: false }, 
                    {  dataField: 'PALLET_NO',  caption: this.$t('pallet_no') , allowEditing: false }, 
                    {  dataField: 'CATEROGY',  caption: this.$t('category') , allowEditing: false},
                    {  dataField: 'ITEM_CODE',  caption: this.$t('item_code') , allowEditing: false},
                    {  dataField: 'ITEM_NAME',  caption: this.$t('item_name') , allowEditing: false},
                    {  dataField: 'UNIT',  caption: this.$t('unit') , allowEditing: false},
                    {  dataField: 'W_COUNT',  caption: this.$t('w_count') , allowEditing: false, formatFloat: this.cwCommonParam.CW_F_NUM1},
                    {  dataField: 'COUNT',  caption: this.$t('count') , allowEditing: false, formatFloat: this.cwCommonParam.CW_F_NUM2},
                    {  dataField: 'QTY',  caption: this.$t('qty') , allowEditing: false, formatFloat: this.cwCommonParam.CW_F_NUM3 },
                   
                    {  dataField: 'ISSUE_BY',  caption: this.$t('issue_by') , allowEditing: false},
                    {  dataField: 'ISSUE_DATE',  caption: this.$t('issue_date') , allowEditing: false, dataType: 'date'},
                    {  dataField: 'PRINT_LOG',  caption: this.$t('print_log') , allowEditing: false, dataType: 'date'},
                    {  dataField: 'PRINT_TIME',  caption: this.$t('print_time') , allowEditing: false}]"
              sel_procedure="CW_SEL_CS30090_3" :max_height="windowHeight * 0.2" @is_process="isProcessing=$event" />
          </v-col>
        </v-row>
      </div>
    </Modal>
  </v-container>

</template>
<script>
    import DatePicker from "@/components/control/DatePicker";
    import DataGridView from '@/components/control/DataGridView'
    import Modal from '@/components/control/Modal';
    import BaseButton from '@/components/control/BaseButton';

export default {
  layout: "default",
  middleware: "user",
  components: {
    DatePicker,
    DataGridView,
    Modal,
    BaseButton,
  },

  data: () => ({
    lstCompany: [],
    lstBiz: [],
    pCompanyPK: null,
    pBizCenterPK: null,

    lstPartnerType:[],
    fRINO:null,
    fRONO:null,
    fBLNO: null,
    fRODateFrom:null,
    fRODateTo:null,
    fConsignor:null,
    fPrintYN:'N',
    fItem:null,
    fPartnerType: null,
    

    lstStorageType:[],
    pStorageTypePK:null,
    pLocation:null,
    pPalletNo:null,
    pLotNo:null,

  }),

  computed: {
    user() {
      return this.$store.getters["auth/user"];
    },
    cwCommonParam() {
      return {...this.$store.getters["auth/cwCommonParam"]}
    }
  },


  mounted() {
    this.bodyInnit();


  },

  watch: {
    pCompanyPK(value) {
      this.loadBizCenter();
    }

  },
  methods: {

    async bodyInnit() {


      this.isProcessing = true;
      let param = [
        this.user.PK
      ];
      const dso = {
        type: "list",
        selpro: "SYS_SEL_LIST_COMPANY_ALL",
        para: param,
      };
      this.lstCompany = await this._dsoCall(dso, "select", false);

      this.isProcessing = false;

      if (this.lstCompany.length > 0) {
        this.pCompany = this.lstCompany[0].PK
         loadBizCenter()
      }

      //TODO  LOAD 

      //lstPartnerType


      this.loadTypeStorage();

    },

    async loadBizCenter() {
      this.isProcessing = true;
      let param = [
        this.pCompany
      ];
      const dso = {
        type: "grid",
        selpro: "LG_SEL_WMS_BIZ",
        para: param,
      };
      this.lstBiz = await this._dsoCall(dso, "select", false);

      this.isProcessing = false;
    },

    async loadTypeStorage() {
      this.isProcessing = true;
      let param = [
        'LGIN0220'
      ];
      const dso = {
        type: "grid",
        selpro: "LG_GET_TCO_COMMCODE_01",
        para: param,
      };
      this.lstStorageType = await this._dsoCall(dso, "select", false);

      this.isProcessing = false;
    },

    searchMain(){},
    searchLabel(){

    },
    printLabel(){

    },

    checkDetail(){
        this.$refs.detailModal.show()
    },
  },

}
</script>
