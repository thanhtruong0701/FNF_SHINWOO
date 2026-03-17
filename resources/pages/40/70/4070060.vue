<template>
  <v-container fluid class="px-0 pt-0" v-resize="onResize">
    <v-row dense align="center" justify="space-between" class="pa-2" no-gutters>

      <v-col md="12" class="d-flex align-center">
        <v-select :label="$t('company')" v-model="lstCompany_p" :items="itemCompany_P" item-text="PARTNER_NAME"
          item-value="PK" persistent-hint :disabled="isProcessing" dense hide-details class="pr-2"></v-select>

        <date-picker :label="$t('period_from')" @returnValue="txtFromDate_P = $event"
          :inputValue="txtFromDate_P"></date-picker>
           <span>&nbsp</span>
        <date-picker :label="$t('period_to')" @returnValue="txtToDate_P = $event" :inputValue="txtToDate_P">
       
        </date-picker>
        <v-text-field clearable dense hide-details :label="$t('item')" v-model="txtItem_Search" class="pl-1" />
        <v-btn icon tile :color="currentTheme" :disabled="isProcessing" @click="onSearch">
          <v-icon>mdi-magnify</v-icon>
        </v-btn>
      </v-col>

    </v-row>
    <v-row no-gutters>
      <v-col md="12" class="py-0">
        <v-card outlined tile v-resize="onResize">
          <DxDataGrid column-resizing-mode="widget" :allow-column-resizing="true" :data-source="dataList_grid1"
           :row-alternation-enabled="true" :show-borders="true" :show-row-lines="true"
            :no-data-text="$t('no_data', 'common')" ref="grdData1" :column-auto-width="true"
            dateSerializationFormat="yyyyMMdd" @rowPrepared="rowPreparedGrid1" @cellPrepared="OnCellPreparedGrid1">
            <DxColumn data-field="ITEM_NAME" :allow-editing="false" :caption="$t('raw_mat')"></DxColumn>

            <DxColumn :caption="$t('e_cust')">
              <DxColumn data-field="BEGIN_ST_QTY" :allow-editing="false" :caption="$t('e_cust_beg_a')"
                data-type="number" :format="gdpFormatNumber"></DxColumn>
              <DxColumn data-field="IMPORT_ST_QTY" :allow-editing="false" :caption="$t('e_cust_import_b')"
                data-type="number" :format="gdpFormatNumber"></DxColumn>
              <DxColumn data-field="EXPORT_ST_QTY" :allow-editing="false" :caption="$t('e_cust_export_c')"
                data-type="number" :format="gdpFormatNumber"></DxColumn>
              <DxColumn data-field="END_BAL" :caption="$t('e_cust_end')" data-type="number"
                :format="gdpFormatNumber"></DxColumn>
            </DxColumn>

            <DxColumn :caption="$t('erp_actual')">
              <DxColumn data-field="BEGIN_NEED_QTY" :allow-editing="false" :caption="$t('erp_actual_beg_a')"
                data-type="number" :format="gdpFormatNumber"></DxColumn>
              <DxColumn data-field="IMPORT_NEED_QTY" :allow-editing="false" :caption="$t('erp_actual_import_b')"
                data-type="number" :format="gdpFormatNumber"></DxColumn>
              <DxColumn data-field="EXPORT_ACT_QTY" :allow-editing="false" :caption="$t('export')"
                data-type="number" :format="gdpFormatNumber"></DxColumn>                
            <!--  <DxColumn data-field="EXPORT_NEED_QTY_NEED" :allow-editing="false"
                :caption="$t('erp_actual_export_c')" data-type="number" :format="gdpFormatNumber"></DxColumn>
              <DxColumn data-field="EXPORT_NEED_QTY" :caption="$t('erp_actual_export_d')" data-type="number"
                :format="gdpFormatNumber"></DxColumn> 
              <DxColumn data-field="BY_PRODUCT_QTY" :caption="$t('erp_actual_export_e')" data-type="number"
                :format="gdpFormatNumber"></DxColumn>-->
              <DxColumn data-field="END_NEED_QTY" :caption="$t('erp_actual_export_f')" data-type="number"
                :format="gdpFormatNumber"></DxColumn>
            </DxColumn>

            <DxColumn data-field="GAP_ST_NEED_QTY" :allow-editing="false" :caption="$t('ecust_vs_actual_gap')"
              data-type="number" :format="gdpFormatNumber" :allow-filtering="false"></DxColumn>
            <DxColumn data-field="DELI_LOSS_RATE" :allow-editing="false" :caption="$t('deli_loss_rate')"
              :allow-filtering="false" data-type="number" :format="gdpFormatNumber"></DxColumn>
            <DxColumn data-field="REMARK" :allow-editing="false" :caption="$t('remark')" :allow-filtering="true">
            </DxColumn>

            <DxColumnChooser :enabled="true" mode="select" />
            <DxFilterRow :visible="false" />
            <DxExport :enabled="true" :allow-export-selected-data="true" />
            <DxSelection mode="single" />
            <DxPaging :enabled="false" />
            <DxEditing mode="cell" start-edit-action="dblClick" :allow-updating="false" />
          </DxDataGrid>
        </v-card>
      </v-col>
    </v-row>
    <v-row no-gutters>
      <v-col md="12" class="py-0">
        <v-card outlined tile v-resize="onResize">
          <DxDataGrid column-resizing-mode="widget" :allow-column-resizing="true" :data-source="dataList_grid2"
             :row-alternation-enabled="true" :show-borders="true" :show-row-lines="true"
            :no-data-text="$t('no_data', 'common')" ref="gridData2" :column-auto-width="true"
            dateSerializationFormat="yyyyMMdd" @rowPrepared="rowPreparedGrid2"
            @selection-changed="onSelectionChanged_grid2"            
            >
            <DxColumn data-field="ITEM_NAME" :allow-editing="false" :caption="$t('raw_mat')"
          >
            </DxColumn>

            <DxColumn data-field="ACTUAL_END_QTY" :allow-editing="false" :caption="$t('actual_end_a')"
            data-type="number"
                :format="gdpFormatNumber">
            </DxColumn>

            <DxColumn data-field="MAT_WH_QTY" :allow-editing="false" :caption="$t('mat_wh_b')"
            data-type="number"
                :format="gdpFormatNumber">
            </DxColumn>

            <DxColumn data-field="WIP_QTY" :allow-editing="false" :caption="$t('wip_c')"
            data-type="number"
                :format="gdpFormatNumber">
            </DxColumn>

          <DxColumn data-field="ACT_SEMI_PRODUCT_QTY" :allow-editing="false" :caption="$t('semi_product_d')"
            data-type="number"
                :format="gdpFormatNumber">
            </DxColumn>

            <DxColumn data-field="ACT_F_G_QTY" :allow-editing="false" :caption="$t('f_g_e')"
            data-type="number"
                :format="gdpFormatNumber">
            </DxColumn> 

           

            <DxColumn data-field="STOCK_LOSS_RATE" :allow-editing="false" :caption="$t('stock_loss_rate')"
            data-type="number"
                :format="gdpFormatNumber">
            </DxColumn>

            <DxColumn data-field="TOTAL_LOSS_RATE" :allow-editing="false" :caption="$t('total_loss_rate')"
            data-type="number"
                :format="gdpFormatNumber">
            </DxColumn>

            <DxColumn data-field="REMARK" :allow-editing="false" :caption="$t('remark')">
            </DxColumn>

            <DxColumnChooser :enabled="true" mode="select" />
            <DxFilterRow :visible="false" />
            <DxExport :enabled="true" :allow-export-selected-data="true" />
            <DxSelection mode="single" />
            <DxPaging :enabled="false" />
            <DxEditing mode="cell" start-edit-action="dblClick" :allow-updating="false" />
          </DxDataGrid>
        </v-card>
      </v-col>
    </v-row>
    <v-row no-gutters>
      <v-col md="12" class="py-0">
        <v-card outlined tile v-resize="onResize">
          <DxDataGrid column-resizing-mode="widget" :allow-column-resizing="true" :data-source="dataList_grid3"
            :height="heightGrid3" :row-alternation-enabled="true" :show-borders="true" :show-row-lines="true"
            :no-data-text="$t('no_data', 'common')" ref="grdData_3" :column-auto-width="true"
            @rowPrepared="rowPreparedGrid3"
            dateSerializationFormat="yyyyMMdd">
            <DxColumn data-field="ITEM_NAME" :allow-editing="false" :caption="$t('material_item')">
            </DxColumn>

            <DxColumn data-field="ASSET_TYPE" :allow-editing="false" :caption="$t('asset_type')">
            </DxColumn>

            <DxColumn data-field="WH_NAME" :allow-editing="false" :caption="$t('location')">
            </DxColumn>

            <DxColumn data-field="PRO_UOM" :allow-editing="false" :caption="$t('product_uom')"
            data-type="number"
                :format="gdpFormatNumber"
            >
            </DxColumn>

            <DxColumn data-field="END_STOCK_QTY" :allow-editing="false" :caption="$t('product_stock')"
            data-type="number"
                :format="gdpFormatNumber"
                >
            </DxColumn>

            <DxColumn data-field="MAT_UOM" :allow-editing="false" :caption="$t('mat_uom')"
            data-type="number"
                :format="gdpFormatNumber">
            </DxColumn>

            <DxColumn data-field="NET_CONS" :allow-editing="false" :caption="$t('net_consumption')"
            data-type="number"
                :format="gdpFormatNumber">
            </DxColumn>

            <DxColumn data-field="ST_LOSS" :allow-editing="false" :caption="$t('st_loss')"
            data-type="number"
                :format="gdpFormatNumber">
            </DxColumn>

            <DxColumn data-field="LOSS_RATE" :allow-editing="false" :caption="$t('loss_rate')"
            data-type="number"
                :format="gdpFormatNumber">
            </DxColumn>

            <DxColumn data-field="NET_LOSS" :allow-editing="false" :caption="$t('net_loss')"
            data-type="number"
                :format="gdpFormatNumber">
            </DxColumn>

               <DxColumn data-field="GAP_LOSS" :allow-editing="false" :caption="$t('gap_loss')"
            data-type="number"
                :format="gdpFormatNumber">
            </DxColumn>

            <DxColumn data-field="ACTUAL_LOSS_RATE" :allow-editing="false" :caption="$t('actual_loss_rate')"
            data-type="number"
                :format="gdpFormatNumber">
            </DxColumn>

          <!--  <DxColumn data-field="ACTUAL_LOSS_RATE" :allow-editing="false" :caption="$t('actual_loss_rate')"
            data-type="number"
                :format="gdpFormatNumber">
            </DxColumn> -->
        

            <DxColumn data-field="REMARK" :allow-editing="false" :caption="$t('remark')">
            </DxColumn>

            <DxColumnChooser :enabled="true" mode="select" />
            <DxFilterRow :visible="false" />
            <DxExport :enabled="true" :allow-export-selected-data="true" />
            <DxSelection mode="single" />
            <DxPaging :enabled="false" />
            <DxEditing mode="cell" start-edit-action="dblClick" :allow-updating="false" />
          </DxDataGrid>
        </v-card>
      </v-col>
    </v-row>

   <!-- <v-row no-gutters>
      <v-col md="12" class="py-0">
        <v-card outlined tile v-resize="onResize">
          <DxDataGrid column-resizing-mode="widget" :allow-column-resizing="true" :data-source="dataList_grid4"
            :row-alternation-enabled="true" :show-borders="true" :show-row-lines="true"
            :no-data-text="$t('no_data', 'common')" ref="grdData_4" :column-auto-width="true"
            dateSerializationFormat="yyyyMMdd">
            <DxColumn data-field="SCRAP" :allow-editing="false" :caption="$t('scrap')">
            </DxColumn>

            <DxColumn data-field="BEG_SCRAP" :allow-editing="false" :caption="$t('begin_scrap')">
            </DxColumn>

            <DxColumn data-field="INCOMMING" :allow-editing="false" :caption="$t('incomming')">
            </DxColumn>

            <DxColumn data-field="END_SCRAP" :allow-editing="false" :caption="$t('end_scrap')">
            </DxColumn>

            <DxColumn data-field="REMARK" :allow-editing="false" :caption="$t('remark')">
            </DxColumn>


            <DxColumnChooser :enabled="true" mode="select" />
            <DxFilterRow :visible="false" />
            <DxExport :enabled="true" :allow-export-selected-data="true" />
            <DxSelection mode="single" />
            <DxPaging :enabled="false" />
            <DxEditing mode="cell" start-edit-action="dblClick" :allow-updating="false" />
          </DxDataGrid>
        </v-card>
      </v-col>
    </v-row> -->


  </v-container>
</template>

<script>
  import DatePicker from "@/components/control/DatePicker";
  import DxDataGrid, {
    DxColumnChooser,
    DxPager,
    DxPaging,
    DxSummary,
    DxTotalItem,
    DxColumn,
    DxSelection,
    DxFilterRow,
    DxHeaderFilter,
    DxFilterPanel,
    DxGroupItem,
    DxGrouping,
    DxGroupPanel,
    DxValueFormat,
    DxScrolling,
    DxExport,
    DxFormat
  } from "devextreme-vue/data-grid";
  import { exportDataGrid } from "devextreme/excel_exporter";

  export default {
    layout: "default",
    middleware: "user",

    components: {
      "date-picker": DatePicker,
      DxDataGrid,
      DxColumnChooser,
      DxPager,
      DxPaging,
      DxSummary,
      DxTotalItem,
      DxColumn,
      DxSelection,
      DxFilterRow,
      DxHeaderFilter,
      DxFilterPanel,
      DxGroupItem,
      DxGrouping,
      DxGroupPanel,
      DxValueFormat,
      DxScrolling,
      DxExport,
      exportDataGrid,
      DxFormat
    },

    data: () => ({
      lstCompany_p: "",
      itemCompany_P: [],
      txtFromDate_P: "",
      txtToDate_P: "",
      txtItem_Search: "",
      dataList_grid1: [],
      dataList_grid2: [],
      dataList_grid3: [],
      dataList_grid4: [],
      gdpFormatNumber: {
        type: "0###,###,###.####",
        precision: 1,
      },
      gdpFormatNumber2: {
        type: "###,###,###",
        precision: 1,
      },
      gdpFormatNumber3: {
        type: "###,###,###.00",
        precision: 1,
      },      
      deli_loss_rate_total:0,
      total_erp_grid1:0,
      total_export_need_qty_need_grid1:0,    
    }),

    computed: {
      user() {
        return this.$store.getters["auth/user"];
      },
     

      heightGrid1() {
        switch (this.$vuetify.breakpoint.name) {
          case "lg":
            return this.windowHeight * 0.3;
            break;
          case "xl":
            return this.windowHeight * 0.20;
            break;
          default:
            return this.windowHeight * 0.3;
        }
      },

      heightGrid2() {
        switch (this.$vuetify.breakpoint.name) {
          case "lg":
            return this.windowHeight * 0.28;
            break;
          case "xl":
            return this.windowHeight * 0.20;
            break;
          default:
            return this.windowHeight * 0.28;
        }
      },

      heightGrid3() {
        switch (this.$vuetify.breakpoint.name) {
          case "lg":
            return this.windowHeight -( (this.windowHeight * 0.3) +  (this.windowHeight * 0.28) + 130) ;
            break;
          case "xl":
            return this.windowHeight -( (this.windowHeight * 0.3) +  (this.windowHeight * 0.28) + 30 );
            break;
          default:
            return this.windowHeight -( (this.windowHeight * 0.3) +  (this.windowHeight * 0.28) + 130);
        }
      }
      // ,heightGrid4() {
      //   switch (this.$vuetify.breakpoint.name) {
      //     case "lg":
      //       return this.windowHeight * 0.2;
      //       break;
      //     case "xl":
      //       return this.windowHeight * 0.15;
      //       break;
      //     default:
      //       return this.windowHeight * 0.2;
      //   }
      // },
      
    },
    mounted() {
      this.onFirstCall();
    },

    created() { },
    watch: {
      lstCompany_p(value)
      {
        this.getCloseDate()
      }
     
    },

    methods: {
      rowPreparedGrid1(e) {
        
       
        if ( e.rowType == "data")
        {
         
          if( e.data.ITEM_NAME == "TOTAL")
          {
            this.deli_loss_rate_total = e.data.DELI_LOSS_RATE
            this.total_erp_grid1 = Number(e.data.BY_PRODUCT_QTY) + Number(e.data.EXPORT_NEED_QTY)
            this.total_export_need_qty_need_grid1 = Number(e.data.EXPORT_NEED_QTY_NEED)
            e.rowElement.style.backgroundColor = "#DCDCDC";
            e.rowElement.classList.remove("dx-selection");
            e.rowElement.classList.remove("dx-row-alt");
            e.rowElement.style.fontWeight="Bold"

          }
          
        }
        
      },

      rowPreparedGrid2(e) {
        //e.component.refresh()                
        if ( e.rowType == "data")
        {         
          if( e.data.ITEM_NAME == "TOTAL")
          {            
            let v_total_b = Number(e.data.SEMI_PRODUCT_QTY) + Number(e.data.F_G_QTY) + Number(this.total_export_need_qty_need_grid1);  
            if ( Number(v_total_b) != 0)
            {            
              e.data.TOTAL_LOSS_RATE = (Number(e.data.GAP_ACTUTAL_QTY) + this.total_erp_grid1) / Number(v_total_b) *100;              
            } 
            e.rowElement.style.backgroundColor = "#DCDCDC";
            e.rowElement.classList.remove("dx-selection");
            e.rowElement.classList.remove("dx-row-alt");
            e.rowElement.style.fontWeight="Bold"                          

          }                
        }
         e.component.refresh(true)                
        
      },

      onSelectionChanged_grid2(e)
      {
        
      },

      rowPreparedGrid3(e) {
        if ( e.rowType == "data")
        {
         
          if( e.data.ITEM_NAME == "TOTAL" || e.data.ASSET_TYPE == "Sub TOTAL" ) 
          {          
            e.rowElement.style.backgroundColor = "#DCDCDC";
            e.rowElement.classList.remove("dx-selection");
            e.rowElement.classList.remove("dx-row-alt");
            e.rowElement.style.fontWeight="Bold"                    
          }          
            
        }
      },


      OnCellPreparedGrid1(e) {
        switch (e.rowType) {
          case "header":
            e.cellElement.style.textAlign = 'center'
            break;
        }
      },

     

      async onFirstCall() {
        const promises = [
          this.getCompany(),
          this.getCloseDate()
        ];
        await Promise.all(promises);
        this.lstCompany_p =
          this.user.TCO_COMPANY_PK === "null"
            ? this.user.TCO_COMPANY_PK
            : this.itemCompany_P[0].PK;

      },

      async getCompany() {
        const dso = {
          type: "list",
          selpro: "LG_SEL_4070060_COMPANY",
          para: [this.user.PK]
        };
        const result = await this._dsoCall(dso, "select", false);
        if (result) {
          this.itemCompany_P = result;
        } else {
          this.itemCompany_P = [];
        }
      },

      async getDataGrid1() {
        const dso = {
          type: "grid",
          selpro: "LG_SEL_4070060_GRID_1",
          para: [
            this.lstCompany_p
            , this.txtFromDate_P
            , this.txtToDate_P
            , this.txtItem_Search
          ],
        };
        this.dataList_grid1 = await this._dsoCall(dso, "select", false);
      },

      async getDataGrid2() {
        const dso = {
          type: "grid",
          selpro: "LG_SEL_4070060_GRID_2",
          para: [
            this.lstCompany_p
            , this.txtFromDate_P
            , this.txtToDate_P
            , this.txtItem_Search
          ],
        };
        this.dataList_grid2 = await this._dsoCall(dso, "select", false);
      },

      async getDataGrid3() {
        const dso = {
          type: "grid",
          selpro: "LG_SEL_4070060_GRID_3",
          para: [
            this.lstCompany_p
            , this.txtFromDate_P
            , this.txtToDate_P
            , this.txtItem_Search
          ],
        };
        this.dataList_grid3 = await this._dsoCall(dso, "select", false);
      },

      async getDataGrid4() {
        const dso = {
          type: "grid",
          selpro: "LG_SEL_4070060_GRID_4",
          para: [
            this.lstCompany_p
            , this.txtFromDate_P
            , this.txtToDate_P
            , this.txtItem_Search
          ],
        };
        this.dataList_grid4 = await this._dsoCall(dso, "select", false);
      },

      async onSearch() {
        
        const promises = [
          this.getDataGrid1(),
          this.getDataGrid2(),
          this.getDataGrid3()
         // ,this.getDataGrid4()             
        ];
        await Promise.all(promises);     
      },

      async getCloseDate()
      {
        const dso = {
        type: "list",
        selpro: "LG_SEL_4070060_DATE",
        para:[this.lstCompany_p]     
      };
        const result = await this._dsoCall(dso, "select", false);
        if (result) {         
          if(result[0].TO_DATE != null)
          {
            this.txtFromDate_P =  result[0].FROM_DATE
            this.txtToDate_P   =  result[0].TO_DATE
          }

        }  
      }
  
    },
  };
</script>

<style scoped>
  .clsRequestQty:deep().v-text-field__slot input {
    color: red;
  }
</style>
