window.__answerXml = `<xml xmlns="https://developers.google.com/blockly/xml" platform="blockly">
  <variables>
    <variable id="var_1">數學</variable>
    <variable id="var_2">自然</variable>
    <variable id="var_3">科技</variable>
    <variable id="var_4">總分</variable>
  </variables>
  <block type="javascript_data_input_scratch" id="blk_input1" x="30" y="30">
    <value name="TEXT">
      <shadow type="text_noquotes" id="shd2">
        <field name="TEXT"></field>
      </shadow>
    </value>
    <next>
      <block type="variables_set_local" id="blk_set4">
        <field name="VAR" id="var_1">數學</field>
        <value name="VALUE">
          <block type="javascript_data_input_get_scratch" id="blk_answer3"></block>
        </value>
        <next>
          <block type="javascript_data_input_scratch" id="blk_input5">
            <value name="TEXT">
              <shadow type="text_noquotes" id="shd6">
                <field name="TEXT"></field>
              </shadow>
            </value>
            <next>
              <block type="variables_set_local" id="blk_set8">
                <field name="VAR" id="var_2">自然</field>
                <value name="VALUE">
                  <block type="javascript_data_input_get_scratch" id="blk_answer7"></block>
                </value>
                <next>
                  <block type="javascript_data_input_scratch" id="blk_input9">
                    <value name="TEXT">
                      <shadow type="text_noquotes" id="shd10">
                        <field name="TEXT"></field>
                      </shadow>
                    </value>
                    <next>
                      <block type="variables_set_local" id="blk_set12">
                        <field name="VAR" id="var_3">科技</field>
                        <value name="VALUE">
                          <block type="javascript_data_input_get_scratch" id="blk_answer11"></block>
                        </value>
                        <next>
                          <block type="variables_set_local" id="blk_set13">
                            <field name="VAR" id="var_4">總分</field>
                            <value name="VALUE">
                              <block type="math_arithmetic" id="blk_arith14">
                                <field name="OP">ADD</field>
                                <value name="A">
                                  <shadow type="math_number" id="shd15">
                                    <field name="NUM">0</field>
                                  </shadow>
                                  <block type="math_arithmetic" id="blk_arith16">
                                    <field name="OP">ADD</field>
                                    <value name="A">
                                      <shadow type="math_number" id="shd17">
                                        <field name="NUM">0</field>
                                      </shadow>
                                      <block type="variables_get" id="blk_get18">
                                        <field name="VAR" id="var_1">數學</field>
                                      </block>
                                    </value>
                                    <value name="B">
                                      <shadow type="math_number" id="shd19">
                                        <field name="NUM">0</field>
                                      </shadow>
                                      <block type="variables_get" id="blk_get20">
                                        <field name="VAR" id="var_2">自然</field>
                                      </block>
                                    </value>
                                  </block>
                                </value>
                                <value name="B">
                                  <shadow type="math_number" id="shd21">
                                    <field name="NUM">0</field>
                                  </shadow>
                                  <block type="variables_get" id="blk_get22">
                                    <field name="VAR" id="var_3">科技</field>
                                  </block>
                                </value>
                              </block>
                            </value>
                            <next>
                              <block type="javascript_data_output" id="blk_output23">
                                <value name="TEXT">
                                  <shadow type="text" id="shd24">
                                    <field name="TEXT"></field>
                                  </shadow>
                                  <block type="variables_get" id="blk_get25">
                                    <field name="VAR" id="var_4">總分</field>
                                  </block>
                                </value>
                                <next>
                                  <block type="controls_if" id="blk_if26">
                                    <mutation elseif="1" else="1"></mutation>
                                    <value name="IF0">
                                      <block type="logic_operation" id="blk_logic27">
                                        <field name="OP">AND</field>
                                        <value name="A">
                                          <block type="logic_operation" id="blk_logic28">
                                            <field name="OP">AND</field>
                                            <value name="A">
                                              <block type="logic_compare" id="blk_cmp29">
                                                <field name="OP">GTE</field>
                                                <value name="A">
                                                  <block type="variables_get" id="blk_get30">
                                                    <field name="VAR" id="var_1">數學</field>
                                                  </block>
                                                </value>
                                                <value name="B">
                                                  <block type="math_number" id="blk_num31">
                                                    <field name="NUM">60</field>
                                                  </block>
                                                </value>
                                              </block>
                                            </value>
                                            <value name="B">
                                              <block type="logic_compare" id="blk_cmp32">
                                                <field name="OP">GTE</field>
                                                <value name="A">
                                                  <block type="variables_get" id="blk_get33">
                                                    <field name="VAR" id="var_2">自然</field>
                                                  </block>
                                                </value>
                                                <value name="B">
                                                  <block type="math_number" id="blk_num34">
                                                    <field name="NUM">60</field>
                                                  </block>
                                                </value>
                                              </block>
                                            </value>
                                          </block>
                                        </value>
                                        <value name="B">
                                          <block type="logic_operation" id="blk_logic35">
                                            <field name="OP">AND</field>
                                            <value name="A">
                                              <block type="logic_compare" id="blk_cmp36">
                                                <field name="OP">GTE</field>
                                                <value name="A">
                                                  <block type="variables_get" id="blk_get37">
                                                    <field name="VAR" id="var_3">科技</field>
                                                  </block>
                                                </value>
                                                <value name="B">
                                                  <block type="math_number" id="blk_num38">
                                                    <field name="NUM">60</field>
                                                  </block>
                                                </value>
                                              </block>
                                            </value>
                                            <value name="B">
                                              <block type="logic_compare" id="blk_cmp39">
                                                <field name="OP">GTE</field>
                                                <value name="A">
                                                  <block type="variables_get" id="blk_get40">
                                                    <field name="VAR" id="var_4">總分</field>
                                                  </block>
                                                </value>
                                                <value name="B">
                                                  <block type="math_number" id="blk_num41">
                                                    <field name="NUM">210</field>
                                                  </block>
                                                </value>
                                              </block>
                                            </value>
                                          </block>
                                        </value>
                                      </block>
                                    </value>
                                    <statement name="DO0">
                                      <block type="javascript_data_output" id="blk_output42">
                                        <value name="TEXT">
                                          <shadow type="text" id="shd43">
                                            <field name="TEXT"></field>
                                          </shadow>
                                          <block type="text" id="blk_text44">
                                            <field name="TEXT">一般錄取</field>
                                          </block>
                                        </value>
                                      </block>
                                    </statement>
                                    <value name="IF1">
                                      <block type="logic_operation" id="blk_logic45">
                                        <field name="OP">AND</field>
                                        <value name="A">
                                          <block type="logic_operation" id="blk_logic46">
                                            <field name="OP">OR</field>
                                            <value name="A">
                                              <block type="logic_operation" id="blk_logic47">
                                                <field name="OP">OR</field>
                                                <value name="A">
                                                  <block type="logic_compare" id="blk_cmp48">
                                                    <field name="OP">EQ</field>
                                                    <value name="A">
                                                      <block type="variables_get" id="blk_get49">
                                                        <field name="VAR" id="var_1">數學</field>
                                                      </block>
                                                    </value>
                                                    <value name="B">
                                                      <block type="math_number" id="blk_num50">
                                                        <field name="NUM">100</field>
                                                      </block>
                                                    </value>
                                                  </block>
                                                </value>
                                                <value name="B">
                                                  <block type="logic_compare" id="blk_cmp51">
                                                    <field name="OP">EQ</field>
                                                    <value name="A">
                                                      <block type="variables_get" id="blk_get52">
                                                        <field name="VAR" id="var_2">自然</field>
                                                      </block>
                                                    </value>
                                                    <value name="B">
                                                      <block type="math_number" id="blk_num53">
                                                        <field name="NUM">100</field>
                                                      </block>
                                                    </value>
                                                  </block>
                                                </value>
                                              </block>
                                            </value>
                                            <value name="B">
                                              <block type="logic_compare" id="blk_cmp54">
                                                <field name="OP">EQ</field>
                                                <value name="A">
                                                  <block type="variables_get" id="blk_get55">
                                                    <field name="VAR" id="var_3">科技</field>
                                                  </block>
                                                </value>
                                                <value name="B">
                                                  <block type="math_number" id="blk_num56">
                                                    <field name="NUM">100</field>
                                                  </block>
                                                </value>
                                              </block>
                                            </value>
                                          </block>
                                        </value>
                                        <value name="B">
                                          <block type="logic_operation" id="blk_logic57">
                                            <field name="OP">AND</field>
                                            <value name="A">
                                              <block type="logic_operation" id="blk_logic58">
                                                <field name="OP">AND</field>
                                                <value name="A">
                                                  <block type="logic_compare" id="blk_cmp59">
                                                    <field name="OP">GTE</field>
                                                    <value name="A">
                                                      <block type="variables_get" id="blk_get60">
                                                        <field name="VAR" id="var_1">數學</field>
                                                      </block>
                                                    </value>
                                                    <value name="B">
                                                      <block type="math_number" id="blk_num61">
                                                        <field name="NUM">50</field>
                                                      </block>
                                                    </value>
                                                  </block>
                                                </value>
                                                <value name="B">
                                                  <block type="logic_compare" id="blk_cmp62">
                                                    <field name="OP">GTE</field>
                                                    <value name="A">
                                                      <block type="variables_get" id="blk_get63">
                                                        <field name="VAR" id="var_2">自然</field>
                                                      </block>
                                                    </value>
                                                    <value name="B">
                                                      <block type="math_number" id="blk_num64">
                                                        <field name="NUM">50</field>
                                                      </block>
                                                    </value>
                                                  </block>
                                                </value>
                                              </block>
                                            </value>
                                            <value name="B">
                                              <block type="logic_compare" id="blk_cmp65">
                                                <field name="OP">GTE</field>
                                                <value name="A">
                                                  <block type="variables_get" id="blk_get66">
                                                    <field name="VAR" id="var_3">科技</field>
                                                  </block>
                                                </value>
                                                <value name="B">
                                                  <block type="math_number" id="blk_num67">
                                                    <field name="NUM">50</field>
                                                  </block>
                                                </value>
                                              </block>
                                            </value>
                                          </block>
                                        </value>
                                      </block>
                                    </value>
                                    <statement name="DO1">
                                      <block type="javascript_data_output" id="blk_output68">
                                        <value name="TEXT">
                                          <shadow type="text" id="shd69">
                                            <field name="TEXT"></field>
                                          </shadow>
                                          <block type="text" id="blk_text70">
                                            <field name="TEXT">特殊錄取</field>
                                          </block>
                                        </value>
                                      </block>
                                    </statement>
                                    <statement name="ELSE">
                                      <block type="javascript_data_output" id="blk_output71">
                                        <value name="TEXT">
                                          <shadow type="text" id="shd72">
                                            <field name="TEXT"></field>
                                          </shadow>
                                          <block type="text" id="blk_text73">
                                            <field name="TEXT">不錄取</field>
                                          </block>
                                        </value>
                                      </block>
                                    </statement>
                                  </block>
                                </next>
                              </block>
                            </next>
                          </block>
                        </next>
                      </block>
                    </next>
                  </block>
                </next>
              </block>
            </next>
          </block>
        </next>
      </block>
    </next>
  </block>
</xml>
`;
