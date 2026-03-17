<template>
  <v-container fluid class="px-0 pt-2" v-resize="onResize">
     <v-card>

      <v-card-text>
        <v-row :disabled="isProcessing">
          <v-col cols="12" sm="12" md="2" lg="2">
            {{ $t( 'today') }} : {{ dashboardtoday }}

          </v-col>
          <v-col cols="12" sm="6" md="2" lg="2">
            <BaseInput v-model="dashboardDO" :label="$t('do')" readonly />
          </v-col>
          <v-col cols="12" sm="6" md="2" lg="2">
            <BaseInput v-model="dashboardDI" :label="$t('di')" readonly />
          </v-col>
          <v-col cols="12" sm="6" md="2" lg="2">
            <BaseInput v-model="dashboardPicking" :label="$t('picking')" readonly />
          </v-col>
          <v-col cols="12" sm="6" md="2" lg="2">
            <BaseInput v-model="dashboardOutCompletion" :label="$t('out_completion')" readonly />
          </v-col>
        </v-row>
      </v-card-text>
    </v-card>

    <v-card style="margin-top: 10px;" :disabled="isProcessing">
     
      <v-card-text>
        <v-row justify="end" class="mr-1" :disabled="isProcessing">
          <BaseButton icon_type="search" :btn_text="$t('search')" 
            @onclick="searchMain" />
             <BaseButton icon_type="add" :btn_text="$t('new')"  />
              <BaseButton icon_type="update" :btn_text="$t('update')"  />
               <BaseButton icon_type="print" :btn_text="$t('print')"  />
        </v-row>
      </v-card-text>
      <v-card-text>

        <v-row :disabled="isProcessing" class="mr-1">
          <v-col cols="12" sm="6" md="3" lg="3">
            <BaseSelect :label="$t('company')" v-model="pCompanyPK" :lstData="lstCompany" item-text="TEXT"
              item-value="PK" />

          </v-col>
          <v-col cols="12" sm="6" md="3" lg="3">


            <BaseSelect :label="$t('biz_center')" v-model="pBizCenterPK" :lstData="lstBiz" item-text="TEXT"
              item-value="PK" />
          </v-col>
        </v-row>
        <v-row class="mr-1">
            <v-col cols="12" sm="6" md="3" lg="3">
            <BaseInput v-model="fOUT_SLIP_NO" :label="$t('out_slip_no')" @keyPressEnter="searchMain" />
          </v-col>
            <v-col cols="12" sm="6" md="3" lg="3">
            <DatePicker :defaultType="''"  :label="$t('out_date')"
              :inputValue="fOUT_DT" @returnValue="fOUT_DT = $event">
            </DatePicker>
          </v-col>
           <v-col cols="12" sm="6" md="3" lg="3">
            <BaseInput v-model="fDI_NO" :label="$t('di_no')" @keyPressEnter="searchMain" />
          </v-col>
           <v-col cols="12" sm="6" md="3" lg="3">
            <BaseInput v-model="fDO_NO" :label="$t('do_no')" @keyPressEnter="searchMain" />
          </v-col>
            <v-col cols="12" sm="6" md="3" lg="3">
            <BaseInput v-model="fCONSIGNOR" :label="$t('consignor')" @keyPressEnter="searchMain" />
          </v-col>
            <v-col cols="12" sm="6" md="3" lg="3">
            <BaseInput v-model="fBL_NO" :label="$t('bl_no')" @keyPressEnter="searchMain" />
          </v-col>
          <v-col  cols="12" sm="6" md="3" lg="3">
               <BaseSelect :label="$t('origin')" v-model="fORIGIN" :lstData="lstOrigin" item-text="NAME" item-value="CODE" :text_all="$t('all')"/>
          </v-col>

          <v-col  cols="12" sm="6" md="3" lg="3">
               <BaseSelect :label="$t('partner_type')" v-model="fPARTNER_TYPE" :lstData="lstPartnerType" item-text="NAME" item-value="CODE" :text_all="$t('all')"/>
          </v-col>
          <v-col cols="12" sm="6" md="3" lg="3">
            <DatePicker :defaultType="''"  :label="$t('di_date_from')"
              :inputValue="fDI_DT_FROM" @returnValue="fDI_DT_FROM = $event">
            </DatePicker>
          </v-col>
          <v-col cols="12" sm="6" md="3" lg="3">
            <DatePicker :defaultType="''"  :label="$t('di_date_to')"
              :inputValue="fDI_DT_TO" @returnValue="fDI_DT_TO = $event">
            </DatePicker>
          </v-col>
          <v-col  cols="12" sm="6" md="3" lg="3">
               <BaseSelect :label="$t('outgoing_type')" v-model="fOUT_TYPE" :lstData="lstOutType" item-text="NAME" item-value="CODE" :text_all="$t('all')"/>
          </v-col>
          <v-col cols="12" sm="6" md="3" lg="3">
            <DatePicker :defaultType="''"  :label="$t('out_plan_date_from')"
              :inputValue="fOUT_PLAN_FROM" @returnValue="fOUT_PLAN_FROM = $event">
            </DatePicker>
          </v-col>
           <v-col cols="12" sm="6" md="3" lg="3">
            <DatePicker :defaultType="''"  :label="$t('out_plan_date_to')"
              :inputValue="fOUT_PLAN_TO" @returnValue="fOUT_PLAN_TO = $event">
            </DatePicker>
          </v-col>
           <v-col cols="12" sm="6" md="6" lg="6">
            <BaseInput v-model="fREMARK" :label="$t('remark')" @keyPressEnter="searchMain" />
          </v-col>

          <v-col cols="12" sm="6" md="3" lg="3">
            <BaseInput v-model="fITEM" :label="$t('item')" @keyPressEnter="searchMain" />
          </v-col>

          <v-col  cols="12" sm="6" md="3" lg="3">
               <BaseSelect :label="$t('slip_status')" v-model="fSTATUS" :lstData="lstOutStatus" item-text="NAME" item-value="CODE" :text_all="$t('all')"/>
          </v-col>
        
        </v-row>

        <v-row class="mr-1">
          <v-col>
            <DataGridView ref="grdMaster" :header="[{  dataField: 'SEQ',  caption: this.$t('seq') , allowEditing: false },
                    {  dataField: 'STATUS',  caption: this.$t('status') , allowEditing: false },
                    {  dataField: 'DI_NO',  caption: this.$t('di_no') , allowEditing: false }, 
                    {  dataField: 'DO_NO',  caption: this.$t('do_no') , allowEditing: false },
                    {  dataField: 'RO_NO',  caption: this.$t('ro_no') , allowEditing: false}, 
                    {  dataField: 'CONSIGNOR_CODE',  caption: this.$t('consignor_code') , allowEditing: false }, 
                    {  dataField: 'CONSIGNOR_NAME',  caption: this.$t('consignor_name') , allowEditing: false }, 
                    {  dataField: 'INCOMING_TYPE',  caption: this.$t('incoming_type') , allowEditing: false},
                    {  dataField: 'BL_NO',  caption: this.$t('bl_no') , allowEditing: false},
                    {  dataField: 'CN_NO',  caption: this.$t('cn_no') , allowEditing: false},
                    {  dataField: 'SEAL',  caption: this.$t('seal') , allowEditing: false},
                    {  dataField: 'ORIGIN',  caption: this.$t('origin') , allowEditing: false},
                    {  dataField: 'UNIT',  caption: this.$t('unit') , allowEditing: false},
                    {  dataField: 'W_COUNT',  caption: this.$t('w_count') , allowEditing: false, formatFloat: this.cwCommonParam.CW_F_NUM1},
                    {  dataField: 'COUNT',  caption: this.$t('count') , allowEditing: false, formatFloat: this.cwCommonParam.CW_F_NUM2},
                    {  dataField: 'QTY',  caption: this.$t('qty') , allowEditing: false, formatFloat: this.cwCommonParam.CW_F_NUM3 }]"
                    sel_procedure="LG_SEL_CS40040_1" :filter_paras="[
                     
                    ]" :max_height="windowHeight * 0.4" @is_process="isProcessing=$event" />
          </v-col>
        </v-row>
      </v-card-text>


    </v-card>

    <Modal ref="modal" width="1000px">
      <div slot="header">
        <v-row justify="end" class="mr-1" :disabled="isProcessing" >
          <BaseButton icon_type="add_new" :btn_text="$t('new')"  />
          <BaseButton icon_type="save" :btn_text="$t('save')"  />
          <BaseButton icon_type="comfirm" :btn_text="$t('comfirm')"  />
          <BaseButton icon_type="cancel" :btn_text="$t('cancel')"  />
          <BaseButton icon_type="delete" :btn_text="$t('delete')" />
          <BaseButton icon_type="print" :btn_text="$t('print')"   />
        </v-row>

      </div>
      <div slot="body">
         <v-row :disabled="isProcessing" class="mr-1">
          <v-col cols="12" sm="6" md="3" lg="3">

              <BaseSelect :label="$t('company')" v-model="master.COMPANY_PK" :lstData="lstCompany" item-text="TEXT" item-value="PK" />
          </v-col>
          <v-col cols="12" sm="6" md="3" lg="3">
          
            <BaseSelect :label="$t('biz_center')" v-model="master.BIZCENTER_PK" :lstData="lstBiz2" item-text="TEXT" item-value="PK" />
          </v-col>
        </v-row>

        <v-row class="mr-1" :disabled="isProcessing">
          <v-col cols="12" sm="6" md="3" lg="3">
            <BaseInput v-model="master.OUT_SLIP_NO"  :label="$t('out_slip_no')" />
          </v-col>
          <v-col cols="12" sm="6" md="3" lg="3">
            <DatePicker :defaultType="''" :disabled="isProcessing" :label="$t('out_date')"
              :inputValue="master.OUT_DATE" @returnValue="master.OUT_DATE = $event">
            </DatePicker>
          </v-col>

            <v-col  cols="12" sm="6" md="3" lg="3">
               <BaseSelect :label="$t('partner_type')" v-model="master.PARTNER_TYPE" :lstData="lstPartnerType" item-text="NAME" item-value="CODE" />
          </v-col>
           <v-col cols="12" sm="6" md="3" lg="3">
            <BaseSelect :label="$t('status')" v-model="master.STATUS" :lstData="lstOutStatus" item-text="NAME" item-value="CODE" />
          </v-col>
          <v-col cols="12" sm="6" md="3" lg="3">
            <DatePicker :defaultType="''" :disabled="isProcessing" :label="$t('do_date')"
              :inputValue="master.DO_DATE" @returnValue="master.DO_DATE = $event">
            </DatePicker>
          </v-col>
           <v-col cols="12" sm="6" md="3" lg="3">
            <DatePicker :defaultType="''" :disabled="isProcessing" :label="$t('do_date')"
              :inputValue="master.OUT_PLAN_DATE" @returnValue="master.OUT_PLAN_DATE = $event">
            </DatePicker>
          </v-col>
         
          <v-col cols="12" sm="6" md="6" lg="6">
            <BaseInput v-model="master.TRUCK_NO" :label="$t('truc_no_or_container')" />
          </v-col>
          <v-col cols="12" sm="6" md="3" lg="3">
            <BaseInput v-model="master.CONSIGNOR" :label="$t('consignor')" />
          </v-col>
          <v-col cols="12" sm="6" md="3" lg="3">
            <BaseInput v-model="master.CONSIGNOR_PIC" :label="$t('consignor_pic')" />
          </v-col>
          <v-col cols="12" sm="6" md="3" lg="3">
            <BaseInput v-model="master.CONTACT_NO" :label="$t('contact_no')" />
          </v-col>
           <v-col cols="12" sm="6" md="3" lg="3">
            <BaseInput v-model="master.ADDRESS" :label="$t('address')" />
          </v-col>

          <v-col cols="12" sm="6" md="3" lg="3">
            <BaseInput v-model="master.REMARK" :label="$t('remark')" />
          </v-col>

          <v-col  cols="12" sm="6" md="3" lg="3">
              <BaseSelect :label="$t('outgoing_type')" v-model="master.OUT_TYPE" :lstData="lstOutType" item-text="NAME" item-value="CODE" />
          </v-col>


          
       
        </v-row>

        <v-row class="mr-1">
          <v-col>
            <DataGridView ref="grdDetail" :header="[{  dataField: 'SEQ',  caption: this.$t('seq') , allowEditing: false },
                    {  dataField: 'TYPE',  caption: this.$t('type') , allowEditing: false }, 
                    {  dataField: 'DO_NO',  caption: this.$t('do_no') , allowEditing: false},
                    {  dataField: 'RO_NO',  caption: this.$t('ro_no') , allowEditing: false},
                    {  dataField: 'CATERORY',  caption: this.$t('caterory') , allowEditing: false},
                    {  dataField: 'ITEM_CODE',  caption: this.$t('item_code') , allowEditing: false},
                    {  dataField: 'ITEM_NAME',  caption: this.$t('item_name') , allowEditing: false},
                    {  dataField: 'UNIT',  caption: this.$t('unit') , allowEditing: false },
                    {  dataField: 'W_COUNT',  caption: this.$t('w_count') , allowEditing: false, formatFloat:this.cwCommonParam.CW_F_NUM1 },
                    {  dataField: 'COUNT',  caption: this.$t('count') , allowEditing: false, formatFloat: this.cwCommonParam.CW_F_NUM2 },
                    {  dataField: 'QTY',  caption: this.$t('qty') , allowEditing: false, formatFloat: this.cwCommonParam.CW_F_NUM3 },
                    {  dataField: 'LOT_NO',  caption: this.$t('serial_no_or_lot_no') , allowEditing: false },
                    {  dataField: 'EXPIRE_DT',  caption: this.$t('expire_dt') , allowEditing: false , dataType: 'date'},
                    {  dataField: 'MANU_DT',  caption: this.$t('manu_dt') , allowEditing: false , dataType: 'date'},
                    {  dataField: 'REMARK',  caption: this.$t('remark') , allowEditing: true}]"
              sel_procedure="CW_SEL_CS30030_2" :filter_paras="[
                    ]" :max_height="windowHeight * 0.2" @is_process="isProcessing=$event" />
          </v-col>
        </v-row>
       
        <v-row class="mr-1" style="margin-top: 10px;"  :disabled="isProcessing" >
           <v-col cols="12" sm="6" md="3" lg="3">
             <BaseInput v-model="fdLocation" :label="$t('location')" />
          </v-col>
          <v-col cols="12" sm="6" md="3" lg="3">
             <BaseInput v-model="fdPalletNO" :label="$t('pallet_no')" />
          </v-col>
           <v-col cols="12" sm="6" md="3" lg="3">
             <BaseInput v-model="fdLotNo" :label="$t('pallet_no')" />
          </v-col>
          <v-col cols="12" sm="6" md="3" lg="3">
           <v-row justify="end">
            <BaseButton icon_type="search" :btn_text="$t('search')"  />
            <BaseButton icon_type="mapping" :btn_text="$t('mapping')"  />
          
          </v-row>
          </v-col>
        </v-row>
        <v-row class="mr-1">
          <v-col>
            <DataGridView ref="grdLocation" :header="[{  dataField: 'SEQ',  caption: this.$t('seq') , allowEditing: false },
                  
                    {  dataField: 'LOCATION',  caption: this.$t('location') , allowEditing: false},
                    {  dataField: 'PALLET_NO',  caption: this.$t('pallet_no') , allowEditing: false }, 
                    {  dataField: 'CATEROGY',  caption: this.$t('category') , allowEditing: false},
                    {  dataField: 'ITEM_CODE',  caption: this.$t('item_code') , allowEditing: false},
                    {  dataField: 'ITEM_NAME',  caption: this.$t('item_name') , allowEditing: false},
                    {  dataField: 'UNIT',  caption: this.$t('unit') , allowEditing: false},
                    {  dataField: 'W_COUNT',  caption: this.$t('w_count') , allowEditing: false, formatFloat: this.cwCommonParam.CW_F_NUM1},
                    {  dataField: 'COUNT',  caption: this.$t('count') , allowEditing: false, formatFloat: this.cwCommonParam.CW_F_NUM2},
                    {  dataField: 'QTY',  caption: this.$t('qty') , allowEditing: false, formatFloat: this.cwCommonParam.CW_F_NUM3 },
                   
                    {  dataField: 'LOT_NO',  caption: this.$t('lot_no') , allowEditing: false},
                    {  dataField: 'EXPIRE_DATE',  caption: this.$t('expire_date') , allowEditing: false, dataType: 'date'},
                    {  dataField: 'MANU_DATE',  caption: this.$t('manu_date') , allowEditing: false, dataType: 'date'},
                    {  dataField: 'INCOMING_STATUS',  caption: this.$t('incoming_status') , allowEditing: false },
                    {  dataField: 'REMARK',  caption: this.$t('remark') , allowEditing: true }]"
              sel_procedure="CW_SEL_CS30030_3" :filter_paras="[
                     
                    ]" :max_height="windowHeight * 0.2" @is_process="isProcessing=$event" />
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
    import BaseSelect from '@/components/control/BaseSelect';
    import BaseInput from '@/components/control/BaseInput';

export default {
  layout: "default",
  middleware: "user",
  components: {
    DatePicker,
    DataGridView,
    Modal,
    BaseButton,
    BaseSelect,
    BaseInput
  },

  data: () => ({
    lstCompany: [],
    lstBiz: [],
    pCompanyPK: null,
    pBizCenterPK: null,

       dashboardtoday: null,
       dashboardDO: null,
       dashboardDI: null,
       dashboardPicking: null,
       dashboardOutCompletion: null,
    

    lstPartnerType: [],
    lstOrigin:[],
    lstOutType:[],
    lstOutStatus:[],

    fOUT_SLIP_NO:null,
    fOUT_DT:null,
    fDI_NO:null,
    fCONSIGNOR:null,
    fBL_NO:null,
    fDI_DT_FROM:null,
    fDI_DT_TO:null,
    fORIGIN:null,
    fOUT_TYPE:null,
    fOUT_PLAN_FROM:null,
    fOUT_PLAN_TO:null,
    fREMARK:null,
    fITEM:null,

    master:{
      _rowstatus: "",
        PK: "",
        COMPANY_PK: "",
        BIZCENTER_PK: "",
        OUT_SLIP_NO: "",
        OUT_DATE: "",
        PARTNER_TYPE: "",
        STATUS: null,
        DO_DATE: "",
        OUT_PLAN_DATE: "",
        TRUCK_NO:"",
        CONSIGNOR:null,
        CONSIGNOR_PIC:null,
        ADDRESS:null,
        CONTACT_NO:null,
        REMARK:"",
        OUT_TYPE:null,

       
    },


    fdLocation:null,
    fdPalletNO:"",
    fdLotNo:"",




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
        selpro: "SYS_SEL_LIST_COMPANY",
        para: param,
      };
      this.lstCompany = await this._dsoCall(dso, "select", false);

      this.isProcessing = false;

      if (this.lstCompany.length > 0) {
        this.pCompany = this.lstCompany[0].PK
         this.loadBizCenter()
      }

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

    searchMain(){
      this.$refs.modal.show()
    },
  },

}
</script>
