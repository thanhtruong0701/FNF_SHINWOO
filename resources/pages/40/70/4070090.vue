<!-- ================================================================= BEGIN DESIGN LAYOUT======================================================================================= -->
<template>
  <v-container fluid class="py-0 px-1" v-resize="onResize">
    <v-card>
      <v-row dense justify="space-between">
        <v-col cols="12">
          <v-card>
            <v-container fluid>
              <div class="d-flex flex-column justify-center">
                <v-container fluid class="">
                  <v-row dense justify="space-between">
                    <v-col cols="12">
                      <v-row>
                         <v-col lg="2" cols="12">
                          <BaseDatePicker
                            :outlined="false"
                            default
                            :label="$t('date_from')"
                            v-model="dt_from"
                          />
                        </v-col>
                        <v-col lg="2" cols="12">
                          <BaseDatePicker
                            :outlined="false"
                            default
                            :label="$t('date_to')"
                            v-model="dt_to"
                          />
                        </v-col>
                        <v-col lg="2" cols="12">
                               <BaseInput :label="$t('plc_address')" v-model="plc_address" />
                          
                          </v-col>
                            <v-col lg="2" cols="12">
                               <BaseInput :label="$t('position_no')" v-model="position_no" />
                          
                          </v-col>
                            <v-col lg="2" cols="12">
                                <div class="d-flex flex-column justify-center">
                           <BaseButton
                           icon_type="search"
                            :btn_text="$t('search')"
                            @onclick="onSearch"
                            :disabled="isProcessing"
                          />
                                </div>
                          </v-col>
                      </v-row>
                   
                    </v-col>
                  </v-row>
                </v-container>
              </div>
            </v-container>
          </v-card>
        </v-col>
  
      </v-row>
      <v-row dense align="stretch" justify="space-between">
        <v-col cols="12">
          <v-card outlined :height="masterContainerHeight">
            <v-container fluid class="">
              <BaseGridView
                ref="grdAutoDoffer"
                :header="grdHeader"
                sel_procedure="LG_SEL_4070090_AUTO_DOFFER"
                :multiselect="true"
                :headertype="1"
                :filter_paras="[this.dt_from,this.dt_to,this.plc_address,this.position_no]"
                :height="gridHeight"
                @cellClick="onCellClick"
              />
            </v-container>
          </v-card>
        </v-col>
      </v-row>
    </v-card>
    <v-card> </v-card>
  </v-container>
</template>

<!-- ================================================================= END DESIGN LAYOUT & BEGIN SCRIPT ========================================================================= --> 

<script>
import moment from "moment";
export default {
  /*############### DEFAULT #######################*/
  layout: "default",
  middleware: "user",
  /*############### components ####################*/
  components: {},
  /*############### data ##########################*/
  data: () => ({
    dt_from: null,
    dt_to: null,

    plc_address: null,
    position_no: null,
  }),
  /*############### created #######################*/
  created() {},
  /*############### watch ######################*/
  watch: {},
  /*############### computed ######################*/
  computed: {
    user() {
      return this.$store.getters["auth/user"];
    },
    gridHeight() {
      return this.formContainerHeight - 200;
    },
    masterContainerHeight() {
      return this.formContainerHeight - 200;
    },
    grdHeader() { return[
      {field:"CARRIAGE_NUM",width:80,title:this.$t("carriage_num"),alignment:"right",type:"number"},
{field:"COUNT",width:80,title:this.$t("count"),alignment:"right",type:"number"},
{field:"CRT_BY",width:80,title:this.$t("crt_by"),alignment:"left",type:"text"},
{field:"CRT_DT",width:80,title:this.$t("crt_dt"),alignment:"left",type:"text"},
{field:"DDHH1",width:80,title:this.$t("ddhh1"),alignment:"right",type:"number"},
{field:"DDHH2",width:80,title:this.$t("ddhh2"),alignment:"right",type:"number"},
{field:"DDHH3",width:80,title:this.$t("ddhh3"),alignment:"right",type:"number"},
{field:"LOT_NO",width:80,title:this.$t("lot_no"),alignment:"right",type:"number"},
{field:"MACHINE_NO",width:80,title:this.$t("machine_no"),alignment:"right",type:"number"},
{field:"MMSS1",width:80,title:this.$t("mmss1"),alignment:"right",type:"number"},
{field:"MMSS2",width:80,title:this.$t("mmss2"),alignment:"right",type:"number"},
{field:"MMSS3",width:80,title:this.$t("mmss3"),alignment:"right",type:"number"},
{field:"MODE_QTY",width:80,title:this.$t("mode_qty"),alignment:"right",type:"number"},
{field:"PK",width:80,title:this.$t("pk"),alignment:"right",type:"number"},
{field:"PLC_ADDRESS",width:80,title:this.$t("plc_address"),alignment:"left",type:"text"},
{field:"POSITION_NO",width:80,title:this.$t("position_no"),alignment:"right",type:"number"},
{field:"SHIFT",width:80,title:this.$t("shift"),alignment:"right",type:"number"},
{field:"YYMM1",width:80,title:this.$t("yymm1"),alignment:"right",type:"number"},
{field:"YYMM2",width:80,title:this.$t("yymm2"),alignment:"right",type:"number"},
{field:"YYMM3",width:80,title:this.$t("yymm3"),alignment:"right",type:"number"},
{field:"YYYYMMDD",width:80,title:this.$t("yyyymmdd"),alignment:"left",type:"text"},


      ]},
  },
  /*############### mounted #######################*/
  mounted() {},

  /*############### methods #######################*/
  methods: {
    onSearch(){
 this.$refs.grdAutoDoffer.loadData();
    }
  },
};
/*==================================================================== END export default  ========================================================================================*/
</script>
<!-- ================================================================= END SCRIPT  ============================================================================================== -->
