<template>
<v-container fluid v-resize="onResize">
  <v-row class="pt-1" dense>
    <v-col md="1">
      <BaseDatePicker v-model="mapDateFrom" default :label="$t('date_from')"></BaseDatePicker>
    </v-col>
    <v-col md="1">
      <BaseDatePicker v-model="mapDateTo" default :label="$t('date_to')"></BaseDatePicker>
    </v-col>
    <v-col md="2">
      <BaseInput  :label="$t('customer')" v-model="customer_name"></BaseInput>
    </v-col>
    <v-col md="2">
      <BaseInput  :label="$t('so_po_no')" v-model="searchNo"></BaseInput>
    </v-col>
    
    <v-col md="2">
      <BaseInput  :label="$t('item')" v-model="item_name"></BaseInput>                 
    </v-col>

    <v-col md="2">
      <BaseSelect
            :label="$t('exchange_yn')"
            v-model="exchange_yn"
            :lstData="lstType"
            item-text="TEXT"
            item-value="PK"              
          />             
    </v-col>
  
    <v-col md="2" class="d-flex justify-end">              
      <BaseButton icon_type="search" :btn_text="$t('search')" @onclick="onSearch"/>
    </v-col>
  </v-row>
  <v-row class="pt-1" dense>

     <v-col md="2">
      <BaseInput  :label="$t('internal_pallet')" v-model="processing_pallet"></BaseInput>
    </v-col>             
    <v-col md="2">
      <BaseInput  :label="$t('buyer_pallet')" v-model="buyer_pallet"></BaseInput>
    </v-col>             
     <v-col md="1">
      <BaseInput :label="$t('pallet_count')" v-model="txtMapBoxNumber02" number="0" readonly />
    </v-col>
    <v-col md="1">
      <BaseInput :label="$t('pallet_qty')" v-model="txtMapBoxQty02" number="0" readonly />
    </v-col>
   
    <v-col md="6" class="d-flex justify-end"> 
      <BaseDatePicker v-model="ExchangeDate" default :label="$t('exchange_date')"></BaseDatePicker>             
      <BaseButton icon_type="confirm" :btn_text="$t('make_exchange')" @onclick="onConfirmExchange"/>
      <BaseButton icon_type="cancel" :btn_text="$t('cancel_exchange')" @onclick="onCancelExchange"/>
    </v-col>
   
  </v-row>


  <v-row class="pt-1" dense>
    <v-col md="12">
      <DataGridView
        ref="grdChecking01"          
        select_mode="Multiple"
        :auto_load="true"
        :max_height="heightGrdDetail"  
        @setDataSource="onAfterLoadChecking"                         
        sel_procedure="LG_SEL_MEPD060_TAB05_1_NOCACHE"
        upd_procedure="LG_UPD_MEPD060_TAB05_1"        
        :filter_paras="[this.mapDateFrom, this.mapDateTo, this.customer_name, this.searchNo, this.worker_name, this.item_name, this.processing_box, this.buyer_box, this.processing_pallet, this.buyer_pallet, this.exchange_yn ]"  
        :update_paras="[
          'PK'
        ]"                  
        :header="[
          {dataField: 'PK',caption: 'INT_TLG_PA_PACKAGES_PK', allowEditing: false, visible: false},
          {dataField: 'BUYER_TLG_PA_PACKAGES_PK',caption: 'BUYER_TLG_PA_PACKAGES_PK', allowEditing: false, visible: false},
          {dataField: 'SEQ',caption: this.$t('seq'), allowEditing: false, alignment: 'center', width: 50},
          {caption: $t('internal_pallet'),alignment: 'center',
            columns: [
              {dataField: 'MAP_DATE',caption: this.$t('date'), allowEditing: false, alignment: 'center', dataType: 'date'},
              {dataField: 'INT_PALLET',caption: this.$t('pallet_id'), allowEditing: false, alignment: 'center', width: 100},
              {dataField: 'WH_NAME',caption: this.$t('wh_name'), allowEditing: false, alignment: 'center'}, 
              {dataField: 'INT_BOX_QTY',caption: this.$t('box_count'), allowEditing: false, alignment: 'center', dataType: 'number', formatFloat: 0, width: 50},                                       
              {dataField: 'INT_PALLET_QTY',caption: this.$t('qty'), allowEditing: false, alignment: 'center', dataType: 'number', formatFloat: 0, width: 70},                                       
            ],
          },
        
          {caption: $t('buyer_pallet'),alignment: 'center',
            columns: [
              {dataField: 'BUYER_PALLET',caption: this.$t('pallet_id'), allowEditing: false, alignment: 'center', width: 100 },        
              {dataField: 'BUYER_PALLET_SEQ',caption: this.$t('pallet_seq'), allowEditing: false, alignment: 'center', width: 100 },          
              {dataField: 'BUYER_BOX_QTY',caption: this.$t('box_count'), allowEditing: false, alignment: 'center', dataType: 'number', formatFloat: 0, width: 50 },                   
              {dataField: 'BUYER_PALLET_QTY',caption: this.$t('qty'), allowEditing: false, alignment: 'center', dataType: 'number', formatFloat: 0, width: 70 },       
            ]
          },
          {caption: $t('mapping_infor'),alignment: 'center',
            columns: [
              {dataField: 'MAP_BOX_QTY',caption: this.$t('box_count'), allowEditing: false, alignment: 'center', dataType: 'number', formatFloat: 0, width: 50  },                   
              {dataField: 'MAP_QTY',caption: this.$t('qty'), allowEditing: false, alignment: 'center', dataType: 'number', formatFloat: 0, width: 70  },                   
            ]
          },
          {caption: $t('exhange_infor'),alignment: 'center',
            columns: [
              {dataField: 'EXCHANGE_YN',caption: this.$t('exc_yn'), allowEditing: false, width: 40, alignment: 'center'},
              {dataField: 'EXCHANGE_NO',caption: this.$t('slip_no'), allowEditing: false},        
            ]
          },
          {dataField: 'ITEM_CODE',caption: this.$t('item_code'), allowEditing: false},
          {dataField: 'ITEM_NAME',caption: this.$t('item_name'), allowEditing: false},
          {dataField: 'UOM',caption: this.$t('uom'), allowEditing: false, alignment: 'center'},
          {dataField: 'PARTNER_NAME',caption: this.$t('customer'), allowEditing: false},
          {dataField: 'PO_NO',caption: this.$t('po_no'), allowEditing: false, alignment: 'center'},
          {dataField: 'GD_REQ_YN',caption: this.$t('gd_req_yn'), allowEditing: false, alignment: 'center'},
          {dataField: 'GD_YN',caption: this.$t('gd_yn'), allowEditing: false, alignment: 'center'},
          {dataField: 'SCAN_DT',caption: this.$t('scan_time'), allowEditing: false},
          {dataField: 'WORKER_NAME',caption: this.$t('worker_name'), allowEditing: false}
          
          
        ]"
      />
    </v-col>
  </v-row>
  <CancelExchangeConfirmDialog ref="refCancelExchangeConfirm" :dialogInfo="[$t('do_you_want_cancel_exchange'),'warning']" @onConfirm="onCancelExchangeMap()" />
  <ConfirmExchangeConfirmDialog ref="refConfirmExchangeConfirm" :dialogInfo="[$t('do_you_want_make_exchange'),'warning']" @onConfirm="onConfirmExchangeMap()" />
</v-container>
</template>

<script>
export default {
  name: "pallet-creation-dialog",
  components: {
    CancelExchangeConfirmDialog: () => import("@/components/dialog/ConfirmDialog"),
    ConfirmExchangeConfirmDialog: () => import("@/components/dialog/ConfirmDialog"),
  },

  props: {},

  data: () => ({
    lstType: [],
    txtMapBoxNumber02: 0,
    txtMapBoxQty02: 0,
    customer: "",
    ExchangeDate: "",
    mapDateFrom: '', mapDateTo: '', customer_name: '', searchNo: '', worker_name: '', item_name: '', processing_box: '', buyer_box: '', processing_pallet: '', buyer_pallet: '', exchange_yn: "",
  }),
  async created() {
    this.lstType = [{PK: "", TEXT: "All" }, {PK: "Y", TEXT: "Yes" }, {PK: "N", TEXT: "No" }];
  },

  mounted(){
  },

  computed: {
    user() {
      return this.$store.getters["auth/user"];
    },
    heightGrdDetail() {
      return this.windowHeight * 0.7;
    },
  },

  methods: {
    onAfterLoadChecking(){
        var totalQty = 0;
        var boxNumber = 0;
        
        var lstData = this.$refs.grdChecking01.getDataSource();
        
        $.each(lstData, function () {
            totalQty += this.MAP_QTY;
            // if (Number(this.BOX_SEQ) == 1)
            // {
              boxNumber = boxNumber + 1;
            // }
        });
        this.txtMapBoxNumber02 = boxNumber ;
        this.txtMapBoxQty02 = totalQty;
    },

    onSearch(){
      this.$refs.grdChecking01.loadData();
    },
    onConfirmExchange(){
      if (this.$refs.grdChecking01.getSelectRowsData().length == 0) {
        this.$refs.alertDialog.showAlert("warning", "warning", "pls_choose_one_detail_to_confirm");
        return;
      }
      else
      {
        this.$refs.refConfirmExchangeConfirm.dialogIsShow = true;
      } 
    },
    async onConfirmExchangeMap(){
      let selectedData = this.$refs.grdChecking01.getSelectRowsData();

      let pks = selectedData.map(q => {
        return q["PK"];
      }).join('/');

      let pks2 = selectedData.map(q => {
        return q["BUYER_TLG_PA_PACKAGES_PK"];
      }).join('/');
     
      const dso = {
        type: "process",
        updpro: "LG_PRO_MEPD060_TAB05_1",
        para: ['CONFIRM',pks, pks2, this.ExchangeDate],
      };
      let row = await this._dsoCall(dso, 'confirm', false);
      if (row) {
        this.showNotification("success","Information", this.$t(row[0].STATUS_NM));
        this.$refs.grdChecking01.loadData();
      }
    },

    onCancelExchange(){
      if (this.$refs.grdChecking01.getSelectRowsData().length == 0) {
        this.$refs.alertDialog.showAlert("warning", "warning", "pls_choose_one_detail_to_cancel");
        return;
      }
      else
      {
        this.$refs.refCancelExchangeConfirm.dialogIsShow = true;
      } 
    },
    async onCancelExchangeMap(){
      let selectedData = this.$refs.grdChecking01.getSelectRowsData();

      let pks = selectedData.map(q => {
        return q["PK"];
      }).join('/');
      let pks2 = selectedData.map(q => {
        return q["BUYER_TLG_PA_PACKAGES_PK"];
      }).join('/');
      const dso = {
        type: "process",
        updpro: "LG_PRO_MEPD060_TAB05_1",
        para: ['CANCEL',pks,pks2,this.ExchangeDate],
      };
      let row = await this._dsoCall(dso, 'cancel', false);
      if (row) {
        this.showNotification("success","Information", this.$t(row[0].STATUS_NM));
        this.$refs.grdChecking01.loadData();
      }
    },

  },
};
</script>