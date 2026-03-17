<template>
<v-container fluid v-resize="onResize">
  <v-row no-gutters class="pb-2">
    <v-col cols="12">
      <v-card class="pa-2">
        <v-row class="pt-0" dense>
          <v-col md="2">
            <BaseInput  :label="$t('devide_in_pallet')" v-model="processing_pallet" @keyPressEnter="onCheck('1')"></BaseInput>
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
          
           <v-col md="12" class="d-flex justify-end">
              <BaseDatePicker v-model="SlipDate" default :label="$t('merge_date')"></BaseDatePicker>                   
              <BaseButton icon_type="confirm" :btn_text="$t('confirm_merge')" @onclick="onConfirmDivide"/>     
          </v-col>
        
        </v-row>
      </v-card>
    </v-col>
  </v-row>

  <v-row class="pt-0" dense>
            
                   
          <v-col md="1">
            <BaseInput :label="$t('box_count')" v-model="txtBoxCount2" number="0" readonly />
          </v-col>
          <v-col md="1">
            <BaseInput :label="$t('pallet_qty')" v-model="txtPalletQty2" number="0" readonly />
          </v-col> 
          <v-col md="1">
            <BaseInput :label="$t('map_qty')" v-model="txtMapQty2" number="0" readonly />
          </v-col> 
          <v-col md="4">
           
          </v-col>   

             
          <v-col md="1">
            <BaseInput :label="$t('box_count')" v-model="txtBoxCount3" number="0" readonly />
          </v-col>
          <v-col md="1">
            <BaseInput :label="$t('pallet_qty')" v-model="txtPalletQty3" number="0" readonly />
          </v-col>   
           <v-col md="1">
            <BaseInput :label="$t('map_qty')" v-model="txtMapQty3" number="0" readonly />
          </v-col> 
          <v-col md="3">
           
          </v-col>               
        
        </v-row>    

  <v-row class="pt-1" dense>
    <v-col md="6">
      <DataGridView
        ref="grdDetail01"          
        select_mode="Multiple"
        :auto_load="true"
        :max_height="heightGrdDetail"  
        @setDataSource="onAfterLoadChecking"                         
        sel_procedure="LG_SEL_MEPD130_TAB03_2"
        upd_procedure=""        
        :filter_paras="[this.tlg_pa_packages_pk1]"  
        :update_paras="[
          'PK'
        ]"                  
        :header="[  
         {caption: $t('list_box_infor_1'),alignment: 'center',
            columns: [
              {dataField: 'PK',caption: 'PK', allowEditing: false, visible: false},
              {dataField: 'SEQ',caption: this.$t('seq'), allowEditing: false, alignment: 'center', width: 50},              
              {dataField: 'ITEM_BC',caption: this.$t('box_item_bc'), allowEditing: false, alignment: 'center', width: 100},                          
              {dataField: 'BC_SEQ',caption: this.$t('box_bc_seq'), allowEditing: false, alignment: 'center', width: 80},                          
              {dataField: 'QTY',caption: this.$t('qty'), allowEditing: false, alignment: 'center', dataType: 'number', formatFloat: 0, width: 70},                                                              
              {dataField: 'MAP_MEPD050_YN',caption: this.$t('map_yn_mepd050'), allowEditing: false, alignment: 'center', width: 120},                                                     
              {dataField: 'MAP_MEPD060_YN',caption: this.$t('map_yn_mepd060'), allowEditing: false, alignment: 'center', width: 120},
              {dataField: 'MAP_QTY',caption: this.$t('map_qty'), allowEditing: false, alignment: 'center', width: 120},                                                                 
              {dataField: 'END_COL',caption: '-', allowEditing: false, alignment: 'center'},                                                     
            ],
          },                   
         
        ]"
      />
    </v-col>
    <v-col md="1">
          <v-row  class="pt-10">
             <v-col md="12" class="d-flex justify-start">
           
            </v-col>
          </v-row>
         
          <v-row>
            <v-col md="12" class="d-flex justify-start">
                <BaseButton icon_type="right" btn_text='     >>     ' @onclick="onSendBox('1')" />            
            </v-col>
          </v-row>
          <v-row>  
            <v-col md="12" class="d-flex justify-start">
                <BaseButton icon_type="left"  btn_text='     <<     ' @onclick="onSendBox('2')" />            
            </v-col>
          </v-row>  
        </v-col>
    <v-col md="5">
      <DataGridView
        ref="grdDetail02"          
        select_mode="Multiple"
        :auto_load="true"
        :max_height="heightGrdDetail"  
        @setDataSource="onAfterLoadChecking"                         
        sel_procedure="LG_SEL_MEPD130_TAB03_2"
        upd_procedure=""        
        :filter_paras="[this.tlg_pa_packages_pk2]"  
        :update_paras="[
          'PK'
        ]"                  
        :header="[          
          {caption: $t('list_box_infor_2'),alignment: 'center',
            columns: [
              {dataField: 'PK',caption: 'PK', allowEditing: false, visible: false},
              {dataField: 'SEQ',caption: this.$t('seq'), allowEditing: false, alignment: 'center', width: 50},              
              {dataField: 'ITEM_BC',caption: this.$t('box_item_bc'), allowEditing: false, alignment: 'center', width: 100},                          
              {dataField: 'BC_SEQ',caption: this.$t('box_bc_seq'), allowEditing: false, alignment: 'center', width: 80}, 
              {dataField: 'QTY',caption: this.$t('qty'), allowEditing: false, alignment: 'center', dataType: 'number', formatFloat: 0, width: 70},  
              {dataField: 'MAP_MEPD050_YN',caption: this.$t('map_yn_mepd050'), allowEditing: false, alignment: 'center', width: 120},                                                     
              {dataField: 'MAP_MEPD060_YN',caption: this.$t('map_yn_mepd060'), allowEditing: false, alignment: 'center', width: 120},
              {dataField: 'MAP_QTY',caption: this.$t('map_qty'), allowEditing: false, alignment: 'center', width: 120},                      
              {dataField: 'END_COL',caption: '-', allowEditing: false, alignment: 'center'},                                                                                           
            ],
          },
        ]"
      />
    </v-col>
  </v-row>
  
  <ConfirmExchangeConfirmDialog ref="refConfirmExchangeConfirm" :dialogInfo="[$t('do_you_want_make_merge_box'),'warning']" @onConfirm="onConfirmMergeBox()" />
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
    txtBoxCount3: 0,
    txtPalletQty3: 0,
    txtMapQty2: 0,
    txtMapQty3: 0,
    customer: "",
    SlipDate: "",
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
        let totalMapQty = 0;
        var lstData = this.$refs.grdDetail01.getDataSource();
        
        $.each(lstData, function () {
            totalQty += this.QTY;
            totalMapQty += this.MAP_QTY;
            // if (Number(this.BOX_SEQ) == 1)
            // {
              boxNumber = boxNumber + 1;
            // }
        });
        this.txtBoxCount2 = boxNumber ;
        this.txtPalletQty2 = totalQty;
        this.txtMapQty2 = totalMapQty;
    },

    onAfterSentData(){
        let totalQty = 0;
        let boxNumber = 0;
        let totalMapQty = 0;
        let totalQty2 = 0;
        let boxNumber2 = 0;
        let totalMapQty2 = 0;
        
        var lstData = this.$refs.grdDetail01.getDataSource();
        
        $.each(lstData, function () {
            totalQty += this.QTY;     
            totalMapQty += this.MAP_QTY;     
            boxNumber = boxNumber + 1;
        });
        this.txtBoxCount2 = boxNumber ;
        this.txtPalletQty2 = totalQty;
        this.txtMapQty2 = totalMapQty;

        var lstData2 = this.$refs.grdDetail02.getDataSource();
      
        $.each(lstData2, function () {
            totalQty2 += this.QTY;          
            boxNumber2 = boxNumber2 + 1;
            totalMapQty2 += this.MAP_QTY;     
        });
        this.txtBoxCount3 = boxNumber2 ;
        this.txtPalletQty3 = totalQty2;
        this.txtMapQty3 = totalMapQty2;
    },

    onSearch(){
      this.$refs.grdDetail01.loadData();
    },

    onSendBox(obj){
     
      let refresh = 0;
      if (obj == '1' )
      {
        
        let arrRowSelected = [...this.$refs.grdDetail01.getSelectRowsData()];
        refresh = arrRowSelected.length > 0 ? 1 : 0;
        
        for(let i = 0; i < arrRowSelected.length; i++)
        {
           
           let insertRow = {};                     
           insertRow.PK = arrRowSelected[i].PK; 
           insertRow.SEQ = arrRowSelected[i].SEQ ; 
           insertRow.ITEM_BC = arrRowSelected[i].ITEM_BC; 
           insertRow.BC_SEQ = arrRowSelected[i].BC_SEQ;                                  
           insertRow.QTY = arrRowSelected[i].QTY;
           insertRow.MAP_MEPD050_YN = arrRowSelected[i].MAP_MEPD050_YN;
           insertRow.MAP_MEPD060_YN = arrRowSelected[i].MAP_MEPD060_YN;
           insertRow.MAP_QTY = arrRowSelected[i].MAP_QTY;
                                  
            this.$refs.grdDetail02.addRowStruct(insertRow);   
        }
        this.$refs.grdDetail01.deleteRows3();
        
      }
      else if (obj == '2' )
      {
        let arrRowSelected2 = [...this.$refs.grdDetail02.getSelectRowsData()];
        refresh = arrRowSelected2.length > 0 ? 1 : 0;
        for(let i = 0; i < arrRowSelected2.length; i++)
        {           
           let insertRow = {};                     
           insertRow.PK = arrRowSelected2[i].PK; 
           insertRow.SEQ = arrRowSelected2[i].SEQ ; 
           insertRow.ITEM_BC = arrRowSelected2[i].ITEM_BC;     
           insertRow.BC_SEQ = arrRowSelected2[i].BC_SEQ;                              
           insertRow.QTY = arrRowSelected2[i].QTY;
           insertRow.MAP_MEPD050_YN = arrRowSelected2[i].MAP_MEPD050_YN;
           insertRow.MAP_MEPD060_YN = arrRowSelected2[i].MAP_MEPD060_YN;
           insertRow.MAP_QTY = arrRowSelected2[i].MAP_QTY;
           this.$refs.grdDetail01.addRowStruct(insertRow);   
        }
        this.$refs.grdDetail02.deleteRows3();

        
      }
      if (refresh > 0)
      {
        this.onAfterSentData();
      }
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
        selpro: "LG_SEL_MEPD130_TAB03_1",      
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

    onConfirmDivide(){
      if (this.tlg_pa_packages_pk1 == "" ) {
        this.$refs.alertDialog.showAlert("warning", "warning", "pls_select_pallet_to_confirm");
        return;
      }
      else
      {
        this.$refs.refConfirmExchangeConfirm.dialogIsShow = true;
      } 
    },
    async onConfirmMergeBox(){    
      let selectedData1 = this.$refs.grdDetail01.getDataSource();
      let selectedData2 = this.$refs.grdDetail02.getDataSource();

      let pks1 = selectedData1.map(q => {
        return q["PK"];
      }).join('/');   
      let pks2 = selectedData2.map(q => {
        return q["PK"];
      }).join('/');   

      const dso = {
        type: "process",
        updpro: "LG_PRO_MEPD130_TAB03_1",
        para: ['CONFIRM',this.tlg_pa_packages_pk1, pks1, pks2, this.SlipDate, ''],
      };
      let row = await this._dsoCall(dso, 'confirm', false);
      if (row) {
        this.showNotification("success","Information", this.$t(row[0].STATUS_NM));
        //this.$refs.grdDetail01.loadData();
        this.onGetPackageInfor(this.processing_pallet, '1'); 
        this.$refs.grdDetail02.Clear();              
      }
    },

  },
};
</script>