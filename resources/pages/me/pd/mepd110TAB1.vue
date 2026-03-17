<template>
<v-container fluid v-resize="onResize">
  <v-row no-gutters class="pb-2">
    <v-col cols="12">
      <v-card class="pa-2">
        <v-row class="pt-0" dense>
          <v-col md="2">
            <BaseInput  :label="$t('from_pallet')" v-model="processing_pallet" @keyPressEnter="onCheck('1')"></BaseInput>
          </v-col>
          <v-col md="2">
            <BaseInput  :label="$t('customer')" v-model="customer_name1" readonly></BaseInput>
          </v-col>
          <v-col md="1">
            <BaseInput  :label="$t('po_no')" v-model="po_no1" readonly></BaseInput>
          </v-col>
          <v-col md="1">
            <BaseInput  :label="$t('lot_no')" v-model="lot_no1" readonly></BaseInput>
          </v-col>
          <v-col md="2">
            <BaseInput  :label="$t('item')" v-model="item_name1" readonly></BaseInput>                 
          </v-col>
          <v-col md="1">
            <BaseInput :label="$t('box_count')" v-model="txtBoxCount1" number="0" readonly />
          </v-col>
          <v-col md="1">
            <BaseInput :label="$t('pallet_qty')" v-model="txtPalletQty1" number="0" readonly />
          </v-col>
         <v-col md="1" >   
           <BaseInput  :label="$t('in_out_yn')" v-model="in_out_yn1" readonly></BaseInput>
          </v-col>
          <v-col md="1">   
           <BaseInput  :label="$t('bc_seq')" v-model="bc_seq1" readonly></BaseInput>              
          </v-col>
        </v-row>
        <v-row class="pt-0" dense>
            
          <v-col md="2">
            <BaseInput  :label="$t('to_pallet')" v-model="buyer_pallet" @keyPressEnter="onCheck('2')"></BaseInput>
          </v-col>  
          <v-col md="2">
            <BaseInput  :label="$t('customer')" v-model="customer_name2" readonly></BaseInput>
          </v-col>
          <v-col md="1">
            <BaseInput  :label="$t('po_no')" v-model="po_no2" readonly></BaseInput>
          </v-col>
          <v-col md="1">
            <BaseInput  :label="$t('lot_no')" v-model="lot_no2" readonly></BaseInput>
          </v-col>
          <v-col md="2">
            <BaseInput  :label="$t('item')" v-model="item_name2" readonly></BaseInput>                 
          </v-col>
          <v-col md="1">
            <BaseInput :label="$t('box_count')" v-model="txtBoxCount2" number="0" readonly />
          </v-col>
          <v-col md="1">
            <BaseInput :label="$t('pallet_qty')" v-model="txtPalletQty2" number="0" readonly />
          </v-col>
        
          <v-col md="1" >       
           <BaseInput  :label="$t('in_out_yn')" v-model="in_out_yn2" readonly></BaseInput>
          </v-col>
          <v-col md="1">   
           <BaseInput  :label="$t('bc_seq')" v-model="bc_seq2" readonly></BaseInput>              
          </v-col>
        
        </v-row>
         <v-row class="pt-0" dense>
          
           <v-col md="12" class="d-flex justify-end">
              <BaseDatePicker v-model="ExchangeDate" default :label="$t('exchange_date')"></BaseDatePicker>                   
            <BaseButton icon_type="confirm" :btn_text="$t('make_exchange')" @onclick="onConfirmExchange"/>     
          </v-col>
        
        </v-row>
      </v-card>
    </v-col>
  </v-row>    

  <v-row class="pt-1" dense>
    <v-col md="6">
      <DataGridView
        ref="grdDetail01"          
        select_mode="single"
        :auto_load="true"
        :max_height="heightGrdDetail"  
        @setDataSource="onAfterLoadChecking"                         
        sel_procedure="LG_SEL_MEPD110_TAB01_2_NOCACHE"
        upd_procedure=""        
        :filter_paras="[this.tlg_pa_packages_pk1]"  
        :update_paras="[
          'PK'
        ]"                  
        :header="[  
         {caption: $t('from_box_infor'),alignment: 'center',
            columns: [
              {dataField: 'PK',caption: 'PK', allowEditing: false, visible: false},
              {dataField: 'SEQ',caption: this.$t('seq'), allowEditing: false, alignment: 'center', width: 50},              
              {dataField: 'ITEM_BC',caption: this.$t('box_item_bc'), allowEditing: false, alignment: 'center', width: 100},                          
              {dataField: 'BC_SEQ',caption: this.$t('box_bc_seq'), allowEditing: false, alignment: 'center', width: 80},                          
              {dataField: 'QTY',caption: this.$t('qty'), allowEditing: false, alignment: 'center', dataType: 'number', formatFloat: 0, width: 70},
              {dataField: 'MAP_MEPD050_YN',caption: this.$t('map_yn_mepd050'), allowEditing: false, alignment: 'center', width: 120},                                                     
              {dataField: 'MAP_MEPD060_YN',caption: this.$t('map_yn_mepd060'), allowEditing: false, alignment: 'center', width: 120},                                                     
              {dataField: 'END_COL',caption: '-', allowEditing: false, alignment: 'center'},                                                     
            ],
          },                   
         
        ]"
      />
    </v-col>
    <v-col md="6">
      <DataGridView
        ref="grdDetail02"          
        select_mode="single"
        :auto_load="true"
        :max_height="heightGrdDetail"  
        @setDataSource="onAfterLoadChecking"                         
        sel_procedure="LG_SEL_MEPD110_TAB01_2_NOCACHE"
        upd_procedure=""        
        :filter_paras="[this.tlg_pa_packages_pk2]"  
        :update_paras="[
          'PK'
        ]"                  
        :header="[          
          {caption: $t('to_box_infor'),alignment: 'center',
            columns: [
              {dataField: 'PK',caption: 'PK', allowEditing: false, visible: false},
              {dataField: 'SEQ',caption: this.$t('seq'), allowEditing: false, alignment: 'center', width: 50},              
              {dataField: 'ITEM_BC',caption: this.$t('box_item_bc'), allowEditing: false, alignment: 'center', width: 100},                          
              {dataField: 'BC_SEQ',caption: this.$t('box_bc_seq'), allowEditing: false, alignment: 'center', width: 80}, 
              {dataField: 'QTY',caption: this.$t('qty'), allowEditing: false, alignment: 'center', dataType: 'number', formatFloat: 0, width: 70},    
              {dataField: 'MAP_MEPD050_YN',caption: this.$t('map_yn_mepd050'), allowEditing: false, alignment: 'center', width: 120},                                                     
              {dataField: 'MAP_MEPD060_YN',caption: this.$t('map_yn_mepd060'), allowEditing: false, alignment: 'center', width: 120},   
              {dataField: 'END_COL',caption: '-', allowEditing: false, alignment: 'center'},                                                                                           
            ],
          },
        ]"
      />
    </v-col>
  </v-row>
  
  <ConfirmExchangeConfirmDialog ref="refConfirmExchangeConfirm" :dialogInfo="[$t('do_you_want_make_exchange'),'warning']" @onConfirm="onConfirmExchangeMap()" />
</v-container>
</template>

<script>
export default {
  name: "pallet-creation-dialog",
  components: {    
    ConfirmExchangeConfirmDialog: () => import("@/components/dialog/ConfirmDialog"),
  },

  props: {},

  data: () => ({
    lstType: [],
    txtBoxCount1: 0,
    txtPalletQty1: 0,
    txtBoxCount2: 0,
    txtPalletQty2: 0,
    customer: "",
    ExchangeDate: "",
    mapDateFrom: '', mapDateTo: '', search_pallet: '',
    tlg_pa_packages_pk1: '',customer_name1: '', po_no1: '', lot_no1: '', worker_name: '', item_name1: '', processing_pallet: '', in_out_yn1:'', bc_seq1: '',
    tlg_pa_packages_pk2: '',customer_name2: '', po_no2: '', lot_no2: '', worker_name: '', item_name2: '', buyer_pallet: '', in_out_yn2: '', bc_seq2: ''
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
      return this.windowHeight * 0.65;
    },
  },

  methods: {
    onAfterLoadChecking(){
        var totalQty = 0;
        var boxNumber = 0;
        
        var lstData = this.$refs.grdDetail01.getDataSource();
        
        $.each(lstData, function () {
            totalQty += this.MAP_QTY;
            // if (Number(this.BOX_SEQ) == 1)
            // {
              boxNumber = boxNumber + 1;
            // }
        });
        this.txtBoxCount2 = boxNumber ;
        this.txtPalletQty2 = totalQty;
    },

    onSearch(){
      this.$refs.grdDetail01.loadData();
    },
    onCheck(obj){
        if (obj == '1' )
        {
          if (this._hasValue(this.processing_pallet) )
          {
            this.onGetPackageInfor(this.processing_pallet, obj);
          }
        }
        else if (obj == '2' )
        {
          if (this._hasValue(this.buyer_pallet) )
          {
            this.onGetPackageInfor(this.buyer_pallet, obj);
          }
        }
    },
    async onGetPackageInfor(p_pallet_id, obj){
   
   
      const dso = {
        type: "list",
        selpro: "LG_SEL_MEPD110_TAB01_1_NOCACHE",      
        para: [p_pallet_id],
      };
      let row = await this._dsoCall(dso, 'select', false);
      if (row) {
        if (obj == '1' )
        {
         this.tlg_pa_packages_pk1 = row[0].PK;
         this.customer_name1 = row[0].PARTNER_NAME;
         this.po_no1 = row[0].PO_NO;
         this.lot_no1 = row[0].LOT_NO;
         this.item_name1 = row[0].ITEM_NAME;
         this.txtBoxCount1 = row[0].BOX_COUNT;
         this.txtPalletQty1 = row[0].QTY;
         this.in_out_yn1 = row[0].IN_OUT_YN;
         this.bc_seq1 = row[0].BC_SEQ;
         this.$refs.grdDetail01.loadData();
        }
        else if (obj == '2' )
        {
        this.tlg_pa_packages_pk2 = row[0].PK;
         this.customer_name2 = row[0].PARTNER_NAME;
         this.po_no2 = row[0].PO_NO;
         this.lot_no2 = row[0].LOT_NO;
         this.item_name2 = row[0].ITEM_NAME;
         this.txtBoxCount2 = row[0].BOX_COUNT;
         this.txtPalletQty2 = row[0].QTY;
         this.in_out_yn2 = row[0].IN_OUT_YN;
         this.bc_seq2 = row[0].BC_SEQ;
         this.$refs.grdDetail02.loadData();
        }
      }
    },

    onConfirmExchange(){
      if (this.tlg_pa_packages_pk1 == "" || this.tlg_pa_packages_pk2 == "" ) {
        this.$refs.alertDialog.showAlert("warning", "warning", "pls_select_pallet_to_confirm");
        return;
      }
      else
      {
        this.$refs.refConfirmExchangeConfirm.dialogIsShow = true;
      } 
    },
    async onConfirmExchangeMap(){

      const dso = {
        type: "process",
        updpro: "LG_PRO_MEPD110_TAB01_1",
        para: ['CONFIRM',this.tlg_pa_packages_pk1, this.tlg_pa_packages_pk2, this.ExchangeDate, ''],
      };
      let row = await this._dsoCall(dso, 'confirm', false);
      if (row) {
        this.showNotification("success","Information", this.$t(row[0].STATUS_NM));
        //this.$refs.grdDetail01.loadData();
        this.onGetPackageInfor(this.processing_pallet, '1');        
        this.onGetPackageInfor(this.buyer_pallet, '2');
      }
    },

  },
};
</script>